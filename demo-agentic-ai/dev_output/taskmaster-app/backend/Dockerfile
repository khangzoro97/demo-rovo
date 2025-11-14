# Multi-stage build for Spring Boot application
FROM --platform=linux/arm64 amazoncorretto:17-alpine AS build

# Install Maven
RUN apk add --no-cache maven wget

# Set working directory
WORKDIR /app

# Copy pom.xml first for better layer caching
COPY pom.xml .

# Download dependencies
RUN mvn dependency:go-offline -B

# Copy source code
COPY src ./src

# Build the application
RUN mvn clean package -DskipTests

# Runtime stage
FROM --platform=linux/arm64 amazoncorretto:17-alpine AS runtime

# Create app directory
WORKDIR /app

# Create non-root user (Alpine syntax)
RUN addgroup -g 1001 -S taskmaster && \
    adduser -S -D -H -u 1001 -h /var/cache/taskmaster -s /sbin/nologin -G taskmaster taskmaster

# Copy jar from build stage
COPY --from=build /app/target/*.jar app.jar

# Create logs directory
RUN mkdir -p logs && chown -R taskmaster:taskmaster /app

# Switch to non-root user
USER taskmaster

# Expose port
EXPOSE 8080

# Health check (wget is available in Alpine)
HEALTHCHECK --interval=30s --timeout=3s --start-period=60s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:8080/actuator/health || exit 1

# Run the application
ENTRYPOINT ["java", \
    "-Dspring.profiles.active=${SPRING_PROFILES_ACTIVE:-docker}", \
    "-Xms256m", \
    "-Xmx512m", \
    "-jar", \
    "app.jar"]