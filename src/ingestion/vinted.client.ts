import axios from 'axios';
import { Injectable, Logger } from '@nestjs/common';
import { RawListing } from './dto/raw-listing.dto';

@Injectable()
export class VintedClient {
  private readonly logger = new Logger(VintedClient.name);

  private readonly BASE_URL =
    'https://www.vinted.fr/api/v2/catalog/items';

  async fetchLatestListings(): Promise<RawListing[]> {
    try {
      const fetchedAt = new Date().toISOString();

      const response = await axios.get(
        'https://www.vinted.fr/api/v2/catalog/items',
        {
          params: {
            order: 'newest_first',
            per_page: 20,
            page: 1,
          },
          headers: {
            'User-Agent':
              'Mozilla/5.0 (Linux; Android 10; Pixel 5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
            'Accept': 'application/json',
            'Accept-Language': 'fr-FR',
            'x-app-id': '4',
            'x-device-id': 'web',
            'x-requested-with': 'XMLHttpRequest',
          },
          timeout: 10000,
        },
      );
      

      const items = response.data?.items;

      if (!Array.isArray(items)) {
        this.logger.warn('No items returned from catalog');
        return [];
      }

      this.logger.log(
        `RAW RESPONSE keys: ${Object.keys(response.data ?? {})}`,
      );
      this.logger.log(
        `RAW items length: ${response.data?.items?.length}`,
      );

      const listings: RawListing[] = items.map((item: any) => ({
        id: String(item.id),
        url: `https://www.vinted.fr${item.url}`,
        source: 'vinted' as const,
      
        title: item.title ?? '',
        description: item.description ?? '',
      
        price: Number(item.price?.amount ?? 0),
        currency: item.price?.currency_code ?? 'EUR',
      
        brand: item.brand?.title,
        size: item.size_title,
        condition: item.status,
      
        photos: (item.photos || []).map(
          (p: any) => p.full_size_url,
        ),
      
        seller: {
          id: String(item.user?.id ?? ''),
          isPro: Boolean(item.user?.is_business),
        },
      
        createdAt: item.created_at_ts
          ? new Date(item.created_at_ts * 1000).toISOString()
          : fetchedAt,
      
        fetchedAt,
        rawPayload: item,
      }));
      

      this.logger.log(`Fetched ${listings.length} listings`);
      return listings;
    } catch (error: any) {
      this.logger.error(
        'Failed to fetch catalog listings',
        error.response?.status ?? error.message,
      );
      return [];
    }
  }
}
