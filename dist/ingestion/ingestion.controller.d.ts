import { IngestionService } from './ingestion.service';
export declare class IngestionController {
    private readonly ingestionService;
    constructor(ingestionService: IngestionService);
    handleMeterStream(data: any): Promise<{
        status: string;
    }>;
    handleVehicleStream(data: any): Promise<{
        status: string;
    }>;
}
