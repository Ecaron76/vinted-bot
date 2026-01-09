export interface RawListing {
    // Identité annonce
    id: string;
    url: string;
    createdAt: string; // ISO date
    fetchedAt: string; // ISO date
  
    // Contenu texte
    title: string;
    description: string;
  
    // Prix
    price: number;
    currency: 'EUR';
  
    // Produit (tel que déclaré par le vendeur)
    brand?: string;
    category?: string;
    size?: string;
    condition?: string;
  
    // Médias
    photos: string[];
  
    // Vendeur
    seller: {
      id: string;
      rating?: number;
      reviewsCount?: number;
      isPro?: boolean;
      country?: string;
    };
  
    // Méta scraping
    source: 'vinted';
    rawPayload?: any; // dump JSON brut (optionnel)
  }
  