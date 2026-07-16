import { Kafka } from "kafkajs";
import type { MessageEnvelope } from "./types.js";

const kafka = new Kafka({
  clientId: "my-consumer",
  brokers: ["localhost:9092"],
});

const consumer = kafka.consumer({ groupId: "integration-group" });

async function consumeMessages() {
  await consumer.connect();
  await consumer.subscribe({
    topic: "integrations.ascend.raw-data",
    fromBeginning: true,
  });

  console.log("Consumer started. Waiting for messages...\n");

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const value = message.value?.toString();
      if (!value) return;

      try {
        const envelope: MessageEnvelope = JSON.parse(value);
        console.log(`[${topic}][partition: ${partition}][offset: ${message.offset}]`);
        console.log(`  Operation   : ${envelope.Operation}`);
        console.log(`  DomainType  : ${envelope.DomainType}`);
        console.log(`  Timestamp   : ${envelope.Timestamp}`);
        console.log(`  ClinicId    : ${envelope.Metadata.ClinicId}`);
        console.log(`  IntegrationId: ${envelope.Metadata.IntegrationId}`);
        console.log(`  Data        : ${JSON.stringify(envelope.Data)}`);
        console.log("---");
      } catch (err) {
        console.error("Failed to parse message:", err);
      }
    },
  });
}

consumeMessages().catch((err) => {
  console.error("Error starting consumer:", err);
});
