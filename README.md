# Kafka Event Streaming Demo

A complete **Apache Kafka** producer-consumer pipeline built with **TypeScript**, **KafkaJS**, and **Docker Compose**. Demonstrates event-driven messaging patterns with structured message envelopes and real-time monitoring via **Provectus Kafka UI**.

## Architecture

```
┌─────────────────┐    ┌──────────────┐    ┌─────────────────┐
│   Producer      │───▶│  Kafka       │───▶│   Consumer      │
│  (TypeScript)   │    │  Broker      │    │  (TypeScript)   │
│                 │    │              │    │                 │
│  Sends typed    │    │  Topic:      │    │  Reads, parses  │
│  MessageEnvelope│    │  integrations│    │  & logs events  │
└─────────────────┘    │  .ascend     │    └─────────────────┘
                       │  .raw-data   │
                       └──────┬───────┘
                              │
                       ┌──────▼───────┐
                       │  Kafka UI    │
                       │  (Provectus) │
                       │  Port: 8080  │
                       └──────────────┘
```

## Tech Stack

| Component      | Technology                        |
|----------------|-----------------------------------|
| **Messaging**  | Apache Kafka (Bitnami 3.5.2)      |
| **Producer**   | TypeScript + KafkaJS              |
| **Consumer**   | TypeScript + KafkaJS              |
| **Orchestration** | Docker Compose (Zookeeper + Kafka + UI) |
| **Monitoring** | Provectus Kafka UI                |

## Message Schema

Messages follow a typed `MessageEnvelope` structure:

```typescript
interface MessageEnvelope {
  Operation: string;       // e.g., "parsedOperation"
  DomainType: string;      // e.g., "appointment", "patient"
  Timestamp: string;       // ISO 8601
  Data: Record<string, any>;
  Metadata: {
    ClinicId: string;
    IntegrationId: string;  // Used as Kafka message key
    OrganizationId: string;
  };
}
```

Using `IntegrationId` as the Kafka message key ensures all messages from the same integration land on the same partition, maintaining ordering guarantees.

## Prerequisites

- [Docker](https://docs.docker.com/desktop/setup/install/windows-install/) (Docker Desktop running)
- [Node.js](https://nodejs.org/en/download) (v18+)

## Setup & Run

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

This spins up:
- **Zookeeper** on port `2181`
- **Kafka Broker** on port `9092`
- **Kafka UI** on port `8080`

### 3. Produce Messages

```bash
npm run produce
```

### 4. Consume Messages

```bash
npm run consume
```

### 5. Monitor in Kafka UI

Open [http://localhost:8080](http://localhost:8080) to see topics, partitions, consumer groups, and messages in real time.

### 6. Tear Down

```bash
npm run kafka:down
```

## Project Structure

```
kafka-event-streaming-demo/
├── producer.ts          # Kafka producer - sends typed MessageEnvelope
├── consumer.ts          # Kafka consumer - reads & parses messages
├── types.ts             # TypeScript interfaces for message schema
├── docker-compose.yml   # Zookeeper + Kafka + Provectus UI
├── package.json
└── tsconfig.json
```

## Learnings

- Kafka's **partitioning by key** ensures ordering for related messages (same IntegrationId)
- **KafkaJS** provides a clean TypeScript-native client for Kafka without JVM overhead
- **Docker Compose** makes it trivial to spin up a full Kafka cluster locally
- **Provectus Kafka UI** gives instant visibility into topics, messages, and consumer lag
