export interface MessageEnvelopeMetadata {
  ClinicId: string;
  IntegrationId: string;
  OrganizationId: string;
}

export interface MessageEnvelope {
  Operation: string;
  DomainType: string;
  Timestamp: string;
  Data: Record<string, any>;
  Metadata: MessageEnvelopeMetadata;
}
