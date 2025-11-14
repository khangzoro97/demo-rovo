# Demo Agentic AI trong Quy trình Sản xuất Phần mềm

## Tổng quan

Dự án này mô phỏng quy trình phát triển phần mềm sử dụng Agentic AI, trong đó các AI Agent tự động hợp tác để hoàn thành một ứng dụng web quản lý nhiệm vụ (To-Do List). Ba Agent chính bao gồm:

1. **BA Agent** - Business Analyst Agent
2. **Dev Agent** - Fullstack Developer Agent  
3. **Tester Agent** - Quality Assurance Agent

## Bài toán cụ thể

**Xây dựng ứng dụng web quản lý nhiệm vụ (To-Do List)** với các tính năng:
- Đăng nhập/đăng ký người dùng
- Thêm, xóa, sửa nhiệm vụ
- Đánh dấu nhiệm vụ hoàn thành
- Lọc nhiệm vụ theo trạng thái
- Giao diện người dùng thân thiện

## Quy trình Agentic AI

### 1. Phase 1: Requirements Gathering
- **BA Agent** thu thập và phân tích yêu cầu
- Output: User Stories, Requirements Document, API Specifications

### 2. Phase 2: Development
- **Dev Agent** nhận input từ BA Agent
- Phát triển backend (Java Spring Boot) và frontend (ReactJS)
- Setup môi trường Docker
- Output: Source code, Docker configuration

### 3. Phase 3: Testing
- **Tester Agent** nhận input từ Dev Agent
- Thực hiện unit tests, integration tests, E2E tests
- Output: Test reports, bug reports, quality metrics

## Sự tương tác giữa các Agent

```mermaid
graph LR
    A[BA Agent] -->|Requirements Document| B[Dev Agent]
    B -->|Source Code| C[Tester Agent]
    C -->|Test Results| B
    C -->|Bug Reports| A
    A -->|Updated Requirements| B
```

## Cấu trúc thư mục

```
demo-agentic-ai/
├── README.md
├── BA_Agent.md
├── Dev_Agent.md
└── Tester_Agent.md
```

## Kết quả mong đợi

Qua quy trình Agentic AI này, chúng ta sẽ có:
- Ứng dụng To-Do List hoàn chỉnh
- Môi trường phát triển tự động (Docker)
- Bộ test cases đầy đủ
- Tài liệu kỹ thuật chi tiết
- Quy trình CI/CD cơ bản

## Lợi ích của Agentic AI

1. **Tự động hóa**: Giảm thiểu can thiệp thủ công
2. **Nhất quán**: Đảm bảo chất lượng đồng đều
3. **Hiệu quả**: Tăng tốc độ phát triển
4. **Truy vết**: Dễ dàng theo dõi quy trình
5. **Mở rộng**: Có thể áp dụng cho các dự án lớn hơn