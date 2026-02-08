# High-Scale Energy Ingestion Engine

## Technical Architecture

This project is a high-performance telemetry ingestion and analytics engine designed to process **14.4 million records daily** (approx. 166 requests per second) from charging infrastructure and electric vehicles.

### 1. Architectural Choices for High Volume
To handle the scale of 14.4M daily records while maintaining real-time responsiveness, the system implements a **Hot/Cold Storage Pattern**:

- **Cold Store (Historical Archive)**:
  - Tables: `meter_telemetry` and `vehicle_telemetry`.
  - Purpose: Stores every individual telemetry point for historical analysis.
  - Optimization: Indexed on `(deviceId, timestamp)` to allow fast retrieval over 24-hour windows without sequential scans.
- **Hot Store (Real-Time State)**:
  - Table: `device_status`.
  - Purpose: Maintains the absolute latest state (SoC, Voltage, Health) for every device.
  - Optimization: Uses **upserts** (Insert on Conflict Update) during ingestion. This converts a potentially massive join/aggregation into a single row lookup ($O(1)$ complexity), ensuring the `GET /v1/status` API remains lightning-fast regardless of history size.

### 2. Data Correlation
Data from independent streams (Grid/Meter vs. Vehicle) is correlated to calculate charging efficiency:
- **Correlation Key**: The system uses a deterministic mapping (or mapping table) where `vehicleId` and `meterId` are linked (e.g., `VEH-1` correlates to `VEH-1_meter`).
- **Efficiency Logic**: By aligning timestamps from both streams, the system calculates the ratio of DC energy delivered to the battery versus AC energy consumed from the grid.

### 3. API Summary
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/v1/ingestion/meter` | Ingest Grid/Meter telemetry. |
| `POST` | `/v1/ingestion/vehicle` | Ingest Vehicle-side telemetry. |
| `GET`  | `/v1/status` | List real-time status of all active devices. |
| `GET`  | `/v1/analytics/performance/:vId` | 24h efficiency and battery health summary. |

---

## Setup and Installation

```bash
# Install dependencies
$ npm install

# Build the project
$ npm run build
```

## Running the App

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev
```

## Running with Docker

The system is containerized with Docker for easy deployment.

```bash
# Start the entire stack (App + Database)
$ docker-compose up --build -d

# View logs
$ docker-compose logs -f app
```
