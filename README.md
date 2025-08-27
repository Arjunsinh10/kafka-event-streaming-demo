# Typescript's script to produce message to kafka

## Setup Steps

### Prerequisites
- Docker should be installed on local machine

### Clone the git repository
``` bash
git clone https://github.com/Arjun-apto/Kafka-script
```
- Open with code editor
- Open terminal and install dependencies
``` bash
npm install
```

- Spin up the containers in docker
``` bash
docker compose up -d
```

- Run the producer script to produce the message
``` bash
npx tsx producer.ts
```