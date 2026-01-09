import { Injectable } from '@nestjs/common';
import { VintedClient } from './vinted.client';

@Injectable()
export class IngestionService {
  constructor(private readonly vintedClient: VintedClient) {}

  async poll(): Promise<void> {
    const listings = await this.vintedClient.fetchLatestListings();
    console.log(
      `Fetched ${listings.length} listings`,
      listings[0],
    );
  }
}