# Business Analyst Agent

## Mô tả vai trò (Role Description)

BA Agent đóng vai trò là chuyên gia phân tích nghiệp vụ tự động, có khả năng:
- Thu thập và phân tích yêu cầu từ stakeholders
- Chuyển đổi yêu cầu nghiệp vụ thành tài liệu kỹ thuật
- Tạo ra user stories và acceptance criteria
- Thiết kế API specifications và data models
- Đảm bảo yêu cầu được hiểu đúng và đầy đủ

## Nhiệm vụ chính (Key Tasks)

### 1. Requirements Gathering
- Phân tích yêu cầu ban đầu: "Ứng dụng quản lý nhiệm vụ"
- Xác định các chức năng core và extended features
- Định nghĩa user personas và use cases

### 2. Documentation Creation
- Viết Requirements Document chi tiết
- Tạo User Stories với format Agile
- Thiết kế wireframes cơ bản
- Xác định business rules và constraints

### 3. Technical Specification
- Định nghĩa API endpoints và data structures
- Thiết kế database schema
- Xác định security requirements
- Lập kế hoạch testing scenarios

### 4. Stakeholder Communication
- Tạo presentation materials
- Chuẩn bị demo scenarios
- Thiết lập acceptance criteria

## Công cụ và công nghệ sử dụng (Tools & Technologies)

- **Confluence** - Tài liệu hóa requirements
- **Jira** - Quản lý user stories và tasks
- **Figma/Draw.io** - Wireframes và flowcharts
- **Swagger/OpenAPI** - API documentation
- **Postman** - API testing và validation
- **Miro** - Collaborative brainstorming
- **Natural Language Processing** - Phân tích yêu cầu text

## Tương tác với các Agent khác (Interactions with Other Agents)

### 🔄 Với Dev Agent
- **Output gửi đi:**
  - Requirements Document (PDF/Markdown)
  - User Stories (JSON format)
  - API Specifications (OpenAPI/Swagger)
  - Database Schema (ERD)
  - Wireframes và mockups

- **Input nhận về:**
  - Technical feasibility feedback
  - Estimation và timeline
  - Architecture proposals
  - Implementation questions

### 🔄 Với Tester Agent
- **Output gửi đi:**
  - Test scenarios và test cases
  - Acceptance criteria
  - Business rules documentation
  - User journey maps

- **Input nhận về:**
  - Test results và findings
  - Usability feedback
  - Bug reports và suggestions
  - Performance metrics

## Ví dụ kịch bản Agentic (Agentic Scenario Example)

### Kịch bản: Phân tích yêu cầu To-Do List App

**Input ban đầu:** "Tạo ứng dụng quản lý nhiệm vụ"

**Quy trình xử lý tự động:**

#### Bước 1: Requirements Analysis
```markdown
## Phân tích yêu cầu ban đầu
- **Loại ứng dụng**: Web-based Task Management
- **Đối tượng sử dụng**: Cá nhân và nhóm nhỏ
- **Platform**: Web (responsive design)
- **Complexity**: Medium (Authentication + CRUD operations)
```

#### Bước 2: User Stories Generation
```markdown
### Epic: Task Management
**User Story 1**: Đăng nhập hệ thống
- *Là người dùng, tôi muốn đăng nhập vào hệ thống để quản lý nhiệm vụ cá nhân*
- **AC1**: Đăng nhập bằng email/password
- **AC2**: Remember login session
- **AC3**: Forgot password functionality

**User Story 2**: Quản lý nhiệm vụ
- *Là người dùng, tôi muốn thêm/sửa/xóa nhiệm vụ để theo dõi công việc*
- **AC1**: Thêm task với title, description, due date
- **AC2**: Sửa thông tin task
- **AC3**: Xóa task với confirmation
- **AC4**: Đánh dấu task completed/pending
```

#### Bước 3: API Specification
```yaml
# Auto-generated API Spec
paths:
  /api/auth/login:
    post:
      summary: User authentication
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/LoginRequest'
              
  /api/tasks:
    get:
      summary: Get user tasks
      parameters:
        - name: status
          in: query
          schema:
            type: string
            enum: [pending, completed, all]
    post:
      summary: Create new task
      requestBody:
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/TaskRequest'
```

#### Bước 4: Output cho Dev Agent
```json
{
  "project": "todo-app",
  "requirements": {
    "functional": [
      "user_authentication",
      "task_crud_operations", 
      "task_status_management",
      "responsive_ui"
    ],
    "non_functional": [
      "performance: < 2s load time",
      "security: JWT authentication",
      "browser_compatibility: Chrome, Firefox, Safari"
    ]
  },
  "tech_stack_recommendations": {
    "backend": "Java Spring Boot",
    "frontend": "ReactJS",
    "database": "PostgreSQL",
    "containerization": "Docker"
  },
  "database_schema": "attached_erd.sql",
  "api_specification": "attached_openapi.yaml",
  "wireframes": "attached_figma_link"
}
```

**Kết quả**: BA Agent tự động chuyển đổi yêu cầu mơ hồ thành tài liệu kỹ thuật chi tiết, chuẩn bị đầy đủ input cho Dev Agent bắt đầu implementation phase.