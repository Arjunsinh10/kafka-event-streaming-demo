<div align="center">

# 📨 Kafka Event Streaming Demo

**A complete Apache Kafka producer-consumer pipeline with TypeScript and Docker**

[![Apache Kafka](https://img.shields.io/badge/Apache_Kafka-231F20?style=for-the-badge&logo=apachekafka&logoColor=white)](https://kafka.apache.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)

</div>

---

## 📌 Overview

This project demonstrates an **event-driven messaging pipeline** using **Apache Kafka** with a typed **TypeScript** producer and consumer. Messages follow a structured `MessageEnvelope` schema with metadata-based partitioning. The entire Kafka infrastructure runs locally via **Docker Compose** with **Provectus Kafka UI** for real-time monitoring.

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                   Docker Compose Network                     │
│                                                             │
│  ┌──────────────┐   ┌──────────────┐   ┌────────────────┐  │
│  │  Zookeeper   │──▶│    Kafka     │◀──│   Kafka UI     │  │
│  │  Port: 2181  │   │   Broker     │   │  (Provectus)   │  │
│  └──────────────┘   │  Port: 9092  │   │  Port: 8080    │  │
│                     └──────┬───────┘   └────────────────┘  │
│                            │                                │
└────────────────────────────┼────────────────────────────────┘
                             │
              Topic: integrations.ascend.raw-data
                             │
             ┌───────────────┴───────────────┐
             │                               │
    ┌────────▼─────────┐           ┌─────────▼────────┐
    │    Producer       │           │    Consumer       │
    │   (TypeScript)    │           │   (TypeScript)    │
    │                   │           │                   │
    │  Sends typed      │           │  Reads, parses    │
    │  MessageEnvelope  │           │  & logs events    │
    │  with partition   │           │  by partition     │
    │  key              │           │  and offset       │
    └──────────────────┘           └──────────────────┘
```

---

## 🛠️ Tech Stack

| Component          | Technology                             |
|--------------------|----------------------------------------|
| **Message Broker** | Apache Kafka 3.5.2 (Bitnami)           |
| **Coordination**   | Apache Zookeeper 3.8                   |
| **Producer**       | TypeScript + KafkaJS                   |
| **Consumer**       | TypeScript + KafkaJS                   |
| **Monitoring**     | Provectus Kafka UI                     |
| **Orchestration**  | Docker Compose                         |
| **Runtime**        | Node.js 18+ with tsx                   |

---

## 📋 Message Schema

Messages follow a strongly-typed `MessageEnvelope` structure:

```typescript
interface MessageEnvelope {
  Operation: string;              // Action type (e.g., "parsedOperation")
  DomainType: string;             // Entity type (e.g., "appointment")
  Timestamp: string;              // ISO 8601 timestamp
  Data: Record<string, any>;      // Payload
  Metadata: {
    ClinicId: string;             // Clinic identifier
    IntegrationId: string;        // ← Used as Kafka message KEY
    OrganizationId: string;       // Organization identifier
  };
}
```

> **Why `IntegrationId` as the key?** — Kafka uses the message key to determine partition assignment. All messages with the same `IntegrationId` land on the **same partition**, guaranteeing **ordering** for related events.

---

## 🚀 Getting Started

### Prerequisites

- [Docker Desktop](https://docs.docker.com/desktop/setup/install/windows-install/) (running)
- [Node.js 18+](https://nodejs.org/en/download)

### 1. Clone & Install

```bash
git clone https://github.com/Arjunsinh10/kafka-event-streaming-demo.git
cd kafka-event-streaming-demo
npm install
```

### 2. Start Kafka Infrastructure

```bash
npm run kafka:up
```

This spins up 3 containers:

| Container   | Port   | Purpose                    |
|-------------|--------|----------------------------|
| Zookeeper   | `2181` | Kafka coordination         |
| Kafka       | `9092` | Message broker             |
| Kafka UI    | `8080` | Web dashboard for monitoring |

### 3. Produce Messages

```bash
npm run produce
```

```
Message sent: {
  Operation: "parsedOperation",
  DomainType: "domainType",
  Timestamp: "2025-07-16T10:30:00.000Z",
  Data: { key1: "Test user", key2: "This user 1" },
  Metadata: { ClinicId: "clinic-123", IntegrationId: "integration-450", ... }
}
```

### 4. Consume Messages

```bash
npm run consume
```

```
Consumer started. Waiting for messages...

[integrations.ascend.raw-data][partition: 0][offset: 0]
  Operation    : parsedOperation
  DomainType   : domainType
  Timestamp    : 2025-07-16T10:30:00.000Z
  ClinicId     : clinic-123
  IntegrationId: integration-450
  Data         : {"key1":"Test user","key2":"This user 1"}
---
```

### 5. Monitor in Kafka UI

Open **[http://localhost:8080](http://localhost:8080)** to see:
- Topics and partitions
- Produced messages with payloads
- Consumer groups and lag
- Broker health

### 6. Tear Down

```bash
npm run kafka:down
```

---

## 📁 Project Structure

```
kafka-event-streaming-demo/
│
├── producer.ts              # Kafka producer — sends typed MessageEnvelope
├── consumer.ts              # Kafka consumer — reads, parses & logs events
├── types.ts                 # TypeScript interfaces for message schema
├── docker-compose.yml       # Zookeeper + Kafka Broker + Provectus UI
├── package.json             # Scripts: produce, consume, kafka:up/down
├── tsconfig.json            # TypeScript configuration
└── README.md
```

---

## 💡 Key Learnings

- **Kafka partitioning by key** ensures strict ordering for related messages — critical for event-driven systems processing integration data
- **KafkaJS** provides a clean, TypeScript-native Kafka client without requiring JVM infrastructure
- **Docker Compose** makes it trivial to spin up a complete Kafka cluster (Zookeeper + Broker + UI) locally in seconds
- **Provectus Kafka UI** gives instant visibility into topics, messages, consumer lag, and broker health — essential for debugging event pipelines
- **Typed message schemas** (TypeScript interfaces) catch serialization bugs at compile time rather than runtime

---

<div align="center">

**Built by [Arjunsinh Jadeja](https://github.com/Arjunsinh10)**

</div>
