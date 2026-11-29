import { check, fail, sleep } from 'k6';
import http from 'k6/http';

const baseURL = 'http://127.0.0.1:3457/api/v2';

export const options = {
  scenarios: {
    task_list: { executor: 'per-vu-iterations', vus: 2, iterations: 10, maxDuration: '20s' },
  },
  thresholds: {
    'checks{phase:smoke}': ['rate==1'],
    'http_req_failed{phase:smoke}': ['rate==0'],
    'http_req_duration{phase:smoke}': ['p(95)<500'],
    'http_reqs{phase:smoke}': ['count==20'],
  },
};

function create(path, data, expectedStatus, authorization = {}) {
  const response = http.post(`${baseURL}${path}`, JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json', ...authorization },
    timeout: '5s',
  });
  if (response.status !== expectedStatus) {
    fail(`Setup POST ${path} returned ${response.status}, expected ${expectedStatus}`);
  }
  return response.json();
}

export function setup() {
  const credentials = { username: `perf-${crypto.randomUUID()}`, password: crypto.randomUUID() };
  create('/register', { ...credentials, email: `${credentials.username}@example.test` }, 201);
  const { token } = create('/login', credentials, 200);
  const headers = { Authorization: `Bearer ${token}` };
  const project = create('/projects', { title: 'Release checklist' }, 201, headers);
  const task = create(`/projects/${project.id}/tasks`, { title: 'Review change log' }, 201, headers);
  return { headers, projectId: project.id, taskId: task.id };
}

export default function ({ headers, projectId, taskId }) {
  const tags = { phase: 'smoke' };
  const response = http.get(`${baseURL}/projects/${projectId}/tasks`, {
    headers,
    timeout: '3s',
    tags: { ...tags, name: 'GET /projects/:id/tasks' },
  });
  check(response, {
    'project tasks return 200': (r) => r.status === 200,
    'the seeded open task belongs to the requested project': (r) => {
      if (r.status !== 200 || !r.headers['Content-Type']?.includes('json')) return false;
      const items = r.json('items');
      return Array.isArray(items) && items.some(
        (task) => task.id === taskId && task.project_id === projectId && task.done === false,
      );
    },
  }, tags);
  sleep(0.2);
}
