# Fullstack Developer Agent

## Mô tả vai trò (Role Description)

Dev Agent là một AI developer tự động có khả năng phát triển full-stack applications từ requirements đến production-ready code. Agent này có expertise trong:
- Backend development với Java Spring Boot
- Frontend development với ReactJS
- Database design và optimization
- DevOps và containerization với Docker
- API development và integration
- Code quality và best practices

## Nhiệm vụ chính (Key Tasks)

### 1. Backend Development
- Thiết kế và implement REST APIs
- Xây dựng data models và repositories
- Implement authentication và authorization
- Xử lý business logic và validation
- Setup database connections và migrations

### 2. Frontend Development  
- Tạo responsive React components
- Implement state management (Redux/Context)
- Integrate với backend APIs
- Design user-friendly interface
- Handle form validation và error handling

### 3. DevOps & Environment Setup
- Tạo Docker containers cho dev/prod environments
- Setup Docker Compose cho local development
- Configure environment variables
- Setup build và deployment scripts
- Implement logging và monitoring

### 4. Code Quality & Documentation
- Write clean, maintainable code
- Implement error handling
- Add code comments và documentation  
- Follow coding standards và conventions
- Setup linting và formatting tools

## Công cụ và công nghệ sử dụng (Tools & Technologies)

### Backend Stack
- **Java 17** - Programming language
- **Spring Boot 3.x** - Application framework
- **Spring Security** - Authentication/Authorization
- **Spring Data JPA** - Database ORM
- **PostgreSQL** - Primary database
- **Maven** - Dependency management
- **JWT** - Token-based authentication

### Frontend Stack
- **ReactJS 18.x** - UI framework
- **TypeScript** - Type safety
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Material-UI/Bootstrap** - UI components
- **React Hook Form** - Form management
- **Context API/Redux** - State management

### DevOps & Tools
- **Docker & Docker Compose** - Containerization
- **Git** - Version control
- **Maven** - Build automation
- **npm/yarn** - Package management
- **VS Code** - IDE
- **Postman** - API testing

## Tương tác với các Agent khác (Interactions with Other Agents)

### 🔄 Với BA Agent
- **Input nhận về:**
  - Requirements Document
  - User Stories và Acceptance Criteria
  - API Specifications (OpenAPI)
  - Database Schema (ERD)
  - Wireframes và UI mockups
  - Technical constraints

- **Output gửi đi:**
  - Technical feasibility analysis
  - Architecture design document
  - Development timeline estimation
  - Questions về ambiguous requirements
  - Technology stack recommendations

### 🔄 Với Tester Agent
- **Output gửi đi:**
  - Complete source code repository
  - API documentation
  - Database setup scripts
  - Docker configuration files
  - Deployment instructions
  - Test data và scenarios

- **Input nhận về:**
  - Bug reports với reproduction steps
  - Performance issues
  - Security vulnerabilities
  - Code quality feedback
  - Integration test failures

## Ví dụ kịch bản Agentic (Agentic Scenario Example)

### Kịch bản: Phát triển To-Do List Application

**Input từ BA Agent:**
```json
{
  "project": "todo-app",
  "requirements": {
    "functional": ["user_authentication", "task_crud_operations"],
    "non_functional": ["performance: < 2s", "security: JWT"]
  },
  "api_specification": "openapi.yaml",
  "database_schema": "schema.sql"
}
```

**Quy trình xử lý tự động:**

#### Bước 1: Architecture Design
```markdown
## System Architecture
- **Pattern**: MVC with layered architecture
- **Backend**: Spring Boot REST API
- **Frontend**: React SPA
- **Database**: PostgreSQL
- **Deployment**: Docker containers
```

#### Bước 2: Backend Implementation
```java
// Auto-generated Spring Boot Application
@SpringBootApplication
@EnableJpaRepositories
public class TodoAppApplication {
    public static void main(String[] args) {
        SpringApplication.run(TodoAppApplication.class, args);
    }
}

// Task Entity
@Entity
@Table(name = "tasks")
public class Task {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String title;
    
    private String description;
    
    @Enumerated(EnumType.STRING)
    private TaskStatus status = TaskStatus.PENDING;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;
    
    private LocalDateTime createdAt;
    private LocalDateTime dueDate;
}

// Task Repository
@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByUserIdAndStatus(Long userId, TaskStatus status);
    List<Task> findByUserIdOrderByCreatedAtDesc(Long userId);
}

// Task Controller
@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "http://localhost:3000")
public class TaskController {
    
    @Autowired
    private TaskService taskService;
    
    @GetMapping
    public ResponseEntity<List<TaskDto>> getTasks(
            @RequestParam(required = false) TaskStatus status,
            Authentication auth) {
        String username = auth.getName();
        List<TaskDto> tasks = taskService.getUserTasks(username, status);
        return ResponseEntity.ok(tasks);
    }
    
    @PostMapping
    public ResponseEntity<TaskDto> createTask(
            @Valid @RequestBody CreateTaskRequest request,
            Authentication auth) {
        String username = auth.getName();
        TaskDto task = taskService.createTask(username, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(task);
    }
}
```

#### Bước 3: Frontend Implementation
```typescript
// Auto-generated React Components
// App.tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

// TaskList.tsx
import React, { useState, useEffect } from 'react';
import { Task, TaskStatus } from '../types/Task';
import { taskService } from '../services/taskService';
import TaskItem from './TaskItem';
import AddTaskForm from './AddTaskForm';

const TaskList: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<TaskStatus | 'all'>('all');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadTasks();
  }, [filter]);

  const loadTasks = async () => {
    setLoading(true);
    try {
      const data = await taskService.getTasks(filter === 'all' ? undefined : filter);
      setTasks(data);
    } catch (error) {
      console.error('Error loading tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="task-list">
      <div className="filters">
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter(TaskStatus.PENDING)}>Pending</button>
        <button onClick={() => setFilter(TaskStatus.COMPLETED)}>Completed</button>
      </div>
      
      <AddTaskForm onTaskAdded={loadTasks} />
      
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="tasks">
          {tasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onTaskUpdated={loadTasks}
              onTaskDeleted={loadTasks}
            />
          ))}
        </div>
      )}
    </div>
  );
};
```

#### Bước 4: Docker Configuration
```yaml
# docker-compose.yml - Auto-generated
version: '3.8'
services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_DB: todoapp
      POSTGRES_USER: todo
      POSTGRES_PASSWORD: password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  backend:
    build: 
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "8080:8080"
    depends_on:
      - postgres
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://postgres:5432/todoapp
      SPRING_DATASOURCE_USERNAME: todo
      SPRING_DATASOURCE_PASSWORD: password

  frontend:
    build:
      context: ./frontend  
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    depends_on:
      - backend

volumes:
  postgres_data:
```

#### Bước 5: Output cho Tester Agent
```json
{
  "deliverables": {
    "source_code": {
      "repository": "todo-app-repo",
      "backend_path": "./backend",
      "frontend_path": "./frontend",
      "documentation": "./docs"
    },
    "deployment": {
      "docker_compose": "./docker-compose.yml",
      "environment_setup": "./setup.sh",
      "build_scripts": "./scripts/build.sh"
    },
    "api_documentation": {
      "swagger_ui": "http://localhost:8080/swagger-ui.html",
      "api_specs": "./docs/api-specification.yaml"
    },
    "test_data": {
      "sample_users": "./test-data/users.json",
      "sample_tasks": "./test-data/tasks.json"
    }
  },
  "completed_features": [
    "user_authentication",
    "task_crud_operations",
    "task_status_management", 
    "responsive_ui"
  ],
  "next_steps": [
    "unit_testing",
    "integration_testing",
    "performance_testing",
    "security_testing"
  ]
}
```

**Kết quả**: Dev Agent tự động chuyển đổi requirements thành production-ready code, bao gồm complete backend API, responsive frontend, và deployment configuration, sẵn sàng cho Tester Agent thực hiện quality assurance.