# TaskFlow – Task Management System

> **Organize. Prioritize. Complete.**

TaskFlow is a clean, simple, and responsive full-stack task management application designed for learning Java, Spring Boot, Spring Data JPA, REST APIs, and MySQL. It allows users to easily create, track, organize, filter, update, and delete their tasks.

---

## 🚀 Features

- **Dashboard Summary**: Real-time stats showing Total Tasks, Pending, In Progress, and Completed task counts.
- **Task Management (CRUD)**: Create new tasks, view task list, edit existing tasks, and delete tasks with confirmation.
- **Priority Levels**: Assign `LOW`, `MEDIUM`, or `HIGH` priority with visual color badges.
- **Task Statuses**: Track task lifecycle (`PENDING`, `IN_PROGRESS`, `COMPLETED`).
- **Due Dates**: Set and view target completion dates.
- **Filter Controls**: Filter tasks dynamically by Status and Priority.
- **Fully Responsive**: Seamlessly works on Desktop, Laptops, Tablets, and Mobile phones without horizontal scrolling.

---

## 🛠️ Tech Stack

### Backend
- **Java 17**
- **Spring Boot 3.2.5**
- **Spring Data JPA** (Hibernate)
- **Maven**

### Database
- **MySQL**

### Frontend
- **HTML5**
- **CSS3** (Flexbox, Grid, Media Queries)
- **Vanilla JavaScript** (fetch API, ES6+)

### Communication
- **REST APIs (JSON)**

---

## 📐 Architecture

TaskFlow uses a standard, beginner-friendly **Layered Architecture**:

```
Frontend (HTML / CSS / JavaScript)
           │
      fetch() REST API (JSON)
           ▼
TaskController (@RestController)
           ▼
TaskService (@Service)
           ▼
TaskRepository (JpaRepository)
           ▼
MySQL Database (taskflow)
```

---

## 🔌 REST API Endpoints

| HTTP Method | Endpoint | Description | Query Parameters |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/tasks` | Get all tasks | `status`, `priority` |
| `GET` | `/api/tasks/{id}` | Get a specific task by ID | None |
| `POST` | `/api/tasks` | Create a new task | None |
| `PUT` | `/api/tasks/{id}` | Update an existing task by ID | None |
| `DELETE` | `/api/tasks/{id}` | Delete a task by ID | None |

### Query Parameter Filtering Examples
- `GET /api/tasks?status=PENDING`
- `GET /api/tasks?priority=HIGH`
- `GET /api/tasks?status=IN_PROGRESS&priority=MEDIUM`

---

## 🗄️ Database Setup (MySQL)

1. **Install and start MySQL Server** on your local machine.
2. Log into MySQL shell or MySQL Workbench:
   ```sql
   CREATE DATABASE taskflow;
   ```
3. Open `src/main/resources/application.properties` and update your MySQL username and password:
   ```properties
   spring.datasource.username=YOUR_MYSQL_USERNAME
   spring.datasource.password=YOUR_MYSQL_PASSWORD
   ```

---

## ▶️ Running the Project

### Using Maven Command Line

1. Clone or open the project folder in your terminal:
   ```bash
   cd TaskFlow
   ```
2. Build and run the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```
3. Open your browser and navigate to:
   ```
   http://localhost:8080
   ```

---

## 🧠 Software Engineer Interview Guide

### 1. What happens when you click "Create Task"?
1. **HTML Form Event**: The user submits the HTML form, calling `handleFormSubmit(event)` in JavaScript.
2. **JavaScript fetch()**: JavaScript packs form data into a JSON object and makes an asynchronous HTTP `POST` request to `http://localhost:8080/api/tasks`.
3. **TaskController**: The `@PostMapping` method receives the HTTP POST request, parses JSON into a Java `Task` object using Jackson, and calls `taskService.createTask(task)`.
4. **TaskService**: Validates input data (e.g. title presence) and calls `taskRepository.save(task)`.
5. **TaskRepository & JPA**: Spring Data JPA generates an SQL `INSERT INTO tasks ...` query and executes it in MySQL.
6. **MySQL**: Stores the task row permanently and generates a unique primary key `id`.
7. **HTTP Response**: The saved `Task` (including its generated `id`) is returned as HTTP `201 Created` back to JavaScript, which reloads the task list UI.

### 2. Key Spring Annotations Explained
- `@SpringBootApplication`: Marks the main entry point class, enabling Spring Boot auto-configuration and component scanning.
- `@Entity`: Declares a Java class as a JPA entity mapped to a MySQL database table.
- `@Id` & `@GeneratedValue`: Identifies the primary key field and configures auto-increment strategy (`GenerationType.IDENTITY`).
- `@RestController`: Tells Spring that this class handles HTTP REST requests and serializes return values directly to JSON.
- `@RequestMapping`: Defines the base URI path for all endpoints in the controller class (`/api/tasks`).
- `@GetMapping`, `@PostMapping`, `@PutMapping`, `@DeleteMapping`: Route specific HTTP methods to Java handler methods.
- `@Service`: Marks a class as a service layer component containing core business logic.
- `JpaRepository`: Interface providing built-in CRUD operations (`save`, `findById`, `findAll`, `deleteById`) without writing SQL.

### 3. Object-Oriented Programming (OOP) Concepts Used
- **Encapsulation**: `Task.java` keeps fields `private` and exposes them safely using public getters and setters.
- **Inheritance**: `TaskRepository` inherits standard database functionality by extending `JpaRepository<Task, Long>`.
- **Abstraction**: Controllers and Services interact with `TaskRepository` interface without needing to know low-level SQL database driver details.
- **Polymorphism**: `TaskRepository` methods automatically map query parameters and handle runtime object instances dynamically.

---

## 📷 Screenshots

*(Add application screenshots here after running the project)*
