import { Kafka } from "kafkajs";
import type { MessageEnvelope } from "./types.js";

// Kafka config
const kafka = new Kafka({
  clientId: "my-producer",
  brokers: ["localhost:9092"],
});

const producer = kafka.producer();

async function publishMessage() {
  const message: MessageEnvelope = {
    Operation: "parsedOperation",
    DomainType: "domainType",
    Timestamp: new Date().toISOString(),
    Data: {
      key1: "Test user",
      key2: "This user 1",
    },
    Metadata: {
      ClinicId: "clinic-123",
      IntegrationId: "integration-450",
      OrganizationId: "org-789",
    },
  };

  await producer.connect();

  await producer.send({
    topic: "integrations.ascend.raw-data",
    messages: [
      {
        key: message.Metadata.IntegrationId,
        value: JSON.stringify(message),
      },
    ],
  });

  console.log("Message sent:", message);

  await producer.disconnect();
}

publishMessage().catch((err) => {
  console.error("Error publishing message", err);
});
