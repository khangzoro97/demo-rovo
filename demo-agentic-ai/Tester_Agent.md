# Tester Agent

## Mô tả vai trò (Role Description)

Tester Agent là một AI quality assurance engineer tự động có khả năng thực hiện comprehensive testing cho ứng dụng. Agent này có expertise trong:
- Unit testing cho backend và frontend
- Integration testing và API testing
- End-to-end testing với automation tools
- Performance testing và load testing
- Security testing và vulnerability scanning
- Test automation và CI/CD integration
- Bug tracking và quality reporting

## Nhiệm vụ chính (Key Tasks)

### 1. Unit Testing
- Tạo và execute unit tests cho backend (JUnit)
- Tạo và execute unit tests cho frontend (Jest)
- Code coverage analysis
- Mock testing và dependency injection
- Test data management

### 2. Integration Testing
- API testing với Postman/REST Assured
- Database integration testing
- Service layer integration testing
- Cross-component testing
- Contract testing

### 3. End-to-End Testing
- UI automation với Selenium WebDriver
- User journey testing
- Cross-browser compatibility testing
- Mobile responsiveness testing
- Accessibility testing (A11Y)

### 4. Performance & Security Testing
- Load testing với JMeter
- Performance profiling
- Memory leak detection
- Security vulnerability scanning
- Penetration testing

### 5. Quality Reporting
- Test report generation
- Bug tracking và prioritization
- Quality metrics collection
- Test automation maintenance
- Continuous improvement recommendations

## Công cụ và công nghệ sử dụng (Tools & Technologies)

### Backend Testing
- **JUnit 5** - Unit testing framework
- **Mockito** - Mocking framework
- **TestContainers** - Integration testing
- **REST Assured** - API testing
- **WireMock** - Service mocking
- **Spring Boot Test** - Spring testing utilities

### Frontend Testing
- **Jest** - JavaScript testing framework
- **React Testing Library** - React component testing
- **Cypress** - E2E testing framework
- **Selenium WebDriver** - Browser automation
- **Puppeteer** - Headless browser testing
- **Storybook** - Component testing

### Performance & Security
- **Apache JMeter** - Load testing
- **Lighthouse** - Performance auditing
- **OWASP ZAP** - Security testing
- **SonarQube** - Code quality analysis
- **Artillery** - Load testing
- **Snyk** - Vulnerability scanning

### Test Management & Reporting
- **TestNG** - Test organization
- **Allure** - Test reporting
- **Jenkins** - CI/CD automation
- **Docker** - Test environment isolation
- **TestRail** - Test case management

## Tương tác với các Agent khác (Interactions with Other Agents)

### 🔄 Với BA Agent
- **Input nhận về:**
  - Test scenarios và test cases
  - Acceptance criteria
  - Business rules documentation
  - User journey maps
  - Performance requirements

- **Output gửi đi:**
  - Test execution results
  - Usability feedback
  - Gap analysis trong requirements
  - Quality metrics reports
  - User experience recommendations

### 🔄 Với Dev Agent
- **Input nhận về:**
  - Complete source code
  - API documentation
  - Database schemas
  - Docker configuration
  - Deployment instructions
  - Build artifacts

- **Output gửi đi:**
  - Comprehensive test reports
  - Bug reports với reproduction steps
  - Performance bottleneck analysis
  - Security vulnerability reports
  - Code quality recommendations
  - Test automation scripts

## Ví dụ kịch bản Agentic (Agentic Scenario Example)

### Kịch bản: Testing To-Do List Application

**Input từ Dev Agent:**
```json
{
  "deliverables": {
    "source_code": "todo-app-repo",
    "api_documentation": "swagger-ui.html",
    "docker_compose": "docker-compose.yml"
  },
  "completed_features": [
    "user_authentication",
    "task_crud_operations", 
    "task_status_management"
  ]
}
```

**Quy trình testing tự động:**

#### Bước 1: Test Strategy Planning
```markdown
## Test Strategy cho To-Do App
### Test Pyramid
- **Unit Tests (70%)**: Logic testing, validation testing
- **Integration Tests (20%)**: API testing, database testing  
- **E2E Tests (10%)**: User journey testing, UI testing

### Test Scope
- **Functional**: Authentication, CRUD operations, status management
- **Non-functional**: Performance, security, usability
- **Cross-cutting**: Error handling, data validation
```

#### Bước 2: Unit Test Implementation
```java
// Backend Unit Tests - Auto-generated
@ExtendWith(MockitoExtension.class)
class TaskServiceTest {

    @Mock
    private TaskRepository taskRepository;
    
    @Mock
    private UserService userService;
    
    @InjectMocks
    private TaskService taskService;

    @Test
    @DisplayName("Should create task successfully when valid data provided")
    void createTask_ValidData_Success() {
        // Given
        String username = "testuser";
        CreateTaskRequest request = new CreateTaskRequest();
        request.setTitle("Test Task");
        request.setDescription("Test Description");
        
        User user = new User();
        user.setId(1L);
        user.setUsername(username);
        
        Task savedTask = new Task();
        savedTask.setId(1L);
        savedTask.setTitle("Test Task");
        savedTask.setUser(user);
        
        when(userService.findByUsername(username)).thenReturn(user);
        when(taskRepository.save(any(Task.class))).thenReturn(savedTask);
        
        // When
        TaskDto result = taskService.createTask(username, request);
        
        // Then
        assertThat(result).isNotNull();
        assertThat(result.getTitle()).isEqualTo("Test Task");
        verify(taskRepository).save(any(Task.class));
    }

    @Test
    @DisplayName("Should throw exception when user not found")
    void createTask_UserNotFound_ThrowsException() {
        // Given
        String username = "nonexistent";
        CreateTaskRequest request = new CreateTaskRequest();
        
        when(userService.findByUsername(username))
            .thenThrow(new UserNotFoundException("User not found"));
        
        // When & Then
        assertThatThrownBy(() -> taskService.createTask(username, request))
            .isInstanceOf(UserNotFoundException.class)
            .hasMessage("User not found");
    }
}
```

```javascript
// Frontend Unit Tests - Auto-generated
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { TaskList } from '../components/TaskList';
import { AuthContext } from '../contexts/AuthContext';
import * as taskService from '../services/taskService';

jest.mock('../services/taskService');

describe('TaskList Component', () => {
  const mockAuthContext = {
    user: { id: 1, username: 'testuser' },
    isAuthenticated: true
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should display tasks when loaded successfully', async () => {
    // Given
    const mockTasks = [
      { id: 1, title: 'Test Task 1', status: 'PENDING' },
      { id: 2, title: 'Test Task 2', status: 'COMPLETED' }
    ];
    
    taskService.getTasks.mockResolvedValue(mockTasks);

    // When
    render(
      <AuthContext.Provider value={mockAuthContext}>
        <TaskList />
      </AuthContext.Provider>
    );

    // Then
    await waitFor(() => {
      expect(screen.getByText('Test Task 1')).toBeInTheDocument();
      expect(screen.getByText('Test Task 2')).toBeInTheDocument();
    });
  });

  test('should create new task when form submitted', async () => {
    // Given
    const newTask = { id: 3, title: 'New Task', status: 'PENDING' };
    taskService.getTasks.mockResolvedValue([]);
    taskService.createTask.mockResolvedValue(newTask);

    render(
      <AuthContext.Provider value={mockAuthContext}>
        <TaskList />
      </AuthContext.Provider>
    );

    // When
    fireEvent.change(screen.getByPlaceholderText('Task title'), {
      target: { value: 'New Task' }
    });
    fireEvent.click(screen.getByText('Add Task'));

    // Then
    await waitFor(() => {
      expect(taskService.createTask).toHaveBeenCalledWith({
        title: 'New Task'
      });
    });
  });
});
```

#### Bước 3: Integration Test Implementation
```java
// API Integration Tests
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@Testcontainers
class TaskControllerIntegrationTest {

    @Container
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:15")
            .withDatabaseName("testdb")
            .withUsername("test")
            .withPassword("test");

    @Autowired
    private TestRestTemplate restTemplate;

    @Autowired
    private JwtTokenProvider tokenProvider;

    @Test
    @DisplayName("Should perform complete CRUD operations on tasks")
    void taskCRUDOperations_IntegrationTest() {
        // Given - Authentication
        String token = authenticateTestUser();
        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(token);

        // Create Task
        CreateTaskRequest createRequest = new CreateTaskRequest();
        createRequest.setTitle("Integration Test Task");
        createRequest.setDescription("Test Description");
        
        HttpEntity<CreateTaskRequest> createEntity = 
            new HttpEntity<>(createRequest, headers);

        // When - Create
        ResponseEntity<TaskDto> createResponse = restTemplate.postForEntity(
            "/api/tasks", createEntity, TaskDto.class);

        // Then - Verify Creation
        assertThat(createResponse.getStatusCode()).isEqualTo(HttpStatus.CREATED);
        TaskDto createdTask = createResponse.getBody();
        assertThat(createdTask.getTitle()).isEqualTo("Integration Test Task");

        // When - Read
        HttpEntity<?> getEntity = new HttpEntity<>(headers);
        ResponseEntity<TaskDto[]> getResponse = restTemplate.exchange(
            "/api/tasks", HttpMethod.GET, getEntity, TaskDto[].class);

        // Then - Verify Read
        assertThat(getResponse.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(getResponse.getBody()).hasSize(1);

        // When - Update
        UpdateTaskRequest updateRequest = new UpdateTaskRequest();
        updateRequest.setTitle("Updated Task Title");
        updateRequest.setStatus(TaskStatus.COMPLETED);
        
        HttpEntity<UpdateTaskRequest> updateEntity = 
            new HttpEntity<>(updateRequest, headers);
            
        restTemplate.exchange("/api/tasks/" + createdTask.getId(), 
            HttpMethod.PUT, updateEntity, Void.class);

        // When - Delete
        restTemplate.exchange("/api/tasks/" + createdTask.getId(), 
            HttpMethod.DELETE, getEntity, Void.class);

        // Then - Verify Deletion
        ResponseEntity<TaskDto[]> finalResponse = restTemplate.exchange(
            "/api/tasks", HttpMethod.GET, getEntity, TaskDto[].class);
        assertThat(finalResponse.getBody()).isEmpty();
    }
}
```

#### Bước 4: E2E Test Implementation
```javascript
// Cypress E2E Tests - Auto-generated
describe('Todo App E2E Tests', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000');
  });

  describe('User Authentication Flow', () => {
    it('should allow user to login and access dashboard', () => {
      // Given - User on login page
      cy.get('[data-testid=email-input]').type('test@example.com');
      cy.get('[data-testid=password-input]').type('password123');
      
      // When - User submits login form
      cy.get('[data-testid=login-button]').click();
      
      // Then - User should be redirected to dashboard
      cy.url().should('eq', 'http://localhost:3000/dashboard');
      cy.get('[data-testid=welcome-message]').should('be.visible');
    });
  });

  describe('Task Management Flow', () => {
    beforeEach(() => {
      // Setup - Login as test user
      cy.login('test@example.com', 'password123');
    });

    it('should complete full task lifecycle', () => {
      // Create Task
      cy.get('[data-testid=add-task-input]').type('E2E Test Task');
      cy.get('[data-testid=add-task-button]').click();
      
      // Verify Task Created
      cy.get('[data-testid=task-item]')
        .should('contain.text', 'E2E Test Task')
        .should('have.class', 'status-pending');

      // Update Task Status
      cy.get('[data-testid=task-checkbox]').click();
      cy.get('[data-testid=task-item]')
        .should('have.class', 'status-completed');

      // Filter Tasks
      cy.get('[data-testid=filter-completed]').click();
      cy.get('[data-testid=task-item]').should('have.length', 1);

      // Delete Task
      cy.get('[data-testid=delete-task-button]').click();
      cy.get('[data-testid=confirm-delete]').click();
      cy.get('[data-testid=task-item]').should('not.exist');
    });

    it('should handle task validation errors', () => {
      // Attempt to create empty task
      cy.get('[data-testid=add-task-button]').click();
      
      // Verify error message
      cy.get('[data-testid=error-message]')
        .should('be.visible')
        .should('contain.text', 'Task title is required');
    });
  });

  describe('Responsive Design Tests', () => {
    it('should work correctly on mobile devices', () => {
      cy.viewport('iphone-x');
      cy.login('test@example.com', 'password123');
      
      // Verify mobile layout
      cy.get('[data-testid=mobile-menu-button]').should('be.visible');
      cy.get('[data-testid=desktop-sidebar]').should('not.be.visible');
      
      // Test mobile task creation
      cy.get('[data-testid=add-task-input]').type('Mobile Test Task');
      cy.get('[data-testid=add-task-button]').click();
      cy.get('[data-testid=task-item]').should('be.visible');
    });
  });
});
```

#### Bước 5: Performance Test Implementation
```javascript
// JMeter Performance Test Script (Auto-generated)
const performanceTest = {
  testPlan: {
    name: "Todo App Performance Test",
    threadGroups: [
      {
        name: "Authentication Load Test",
        threads: 100,
        rampUp: 60,
        duration: 300,
        requests: [
          {
            name: "Login Request",
            method: "POST",
            url: "${BASE_URL}/api/auth/login",
            body: {
              email: "user${__threadNum}@test.com",
              password: "password123"
            },
            assertions: [
              { responseTime: "< 2000ms" },
              { httpCode: "200" }
            ]
          }
        ]
      },
      {
        name: "Task Operations Load Test", 
        threads: 50,
        rampUp: 30,
        duration: 600,
        requests: [
          {
            name: "Get Tasks",
            method: "GET",
            url: "${BASE_URL}/api/tasks",
            headers: { "Authorization": "Bearer ${token}" },
            assertions: [
              { responseTime: "< 1000ms" },
              { httpCode: "200" }
            ]
          },
          {
            name: "Create Task",
            method: "POST", 
            url: "${BASE_URL}/api/tasks",
            body: {
              title: "Load Test Task ${__time}",
              description: "Performance testing task"
            },
            assertions: [
              { responseTime: "< 1500ms" },
              { httpCode: "201" }
            ]
          }
        ]
      }
    ],
    acceptanceCriteria: {
      averageResponseTime: "< 1000ms",
      p95ResponseTime: "< 2000ms", 
      errorRate: "< 1%",
      throughput: "> 100 requests/sec"
    }
  }
};
```

#### Bước 6: Test Execution & Reporting
```json
// Auto-generated Test Report
{
  "testExecution": {
    "timestamp": "2024-01-15T10:30:00Z",
    "environment": "staging",
    "version": "1.0.0-SNAPSHOT"
  },
  "testResults": {
    "unitTests": {
      "backend": {
        "total": 45,
        "passed": 43,
        "failed": 2,
        "coverage": "87%"
      },
      "frontend": {
        "total": 32,
        "passed": 32,
        "failed": 0,
        "coverage": "91%" 
      }
    },
    "integrationTests": {
      "total": 15,
      "passed": 14,
      "failed": 1,
      "duration": "2m 45s"
    },
    "e2eTests": {
      "total": 12,
      "passed": 11,
      "failed": 1,
      "duration": "8m 15s"
    },
    "performanceTests": {
      "averageResponseTime": "856ms",
      "p95ResponseTime": "1.2s",
      "errorRate": "0.3%",
      "status": "PASSED"
    }
  },
  "bugs": [
    {
      "id": "BUG-001",
      "severity": "Medium",
      "description": "Task deletion confirmation dialog not showing on mobile",
      "component": "Frontend",
      "status": "Open"
    },
    {
      "id": "BUG-002", 
      "severity": "Low",
      "description": "API response time occasionally exceeds 2s under load",
      "component": "Backend",
      "status": "Open"
    }
  ],
  "recommendations": [
    "Implement database indexing for better query performance",
    "Add loading states for better UX during API calls",
    "Consider implementing caching for frequently accessed data",
    "Add retry mechanism for failed API requests"
  ]
}
```

#### Bước 7: Output cho BA và Dev Agents
```json
{
  "qualityAssessment": {
    "overallStatus": "CONDITIONAL_PASS",
    "testCoverage": "89%",
    "codeQuality": "B+",
    "performanceGrade": "A-",
    "securityScore": "85/100"
  },
  "criticalIssues": 2,
  "blockerIssues": 0,
  "readyForProduction": false,
  "recommendedActions": [
    "Fix mobile UI issues before release",
    "Optimize database queries for better performance",
    "Implement proper error handling for edge cases"
  ],
  "nextTestingPhase": "User Acceptance Testing",
  "estimatedFixTime": "2-3 days"
}
```

**Kết quả**: Tester Agent tự động thực hiện comprehensive testing, phát hiện issues, và cung cấp detailed feedback cho cả BA và Dev Agents để cải thiện chất lượng sản phẩm trước khi release.