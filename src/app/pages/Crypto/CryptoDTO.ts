export class CryptoDTO {
  id: string = '';
  name: string = '';
  symbol: string = '';
  image: string = '';
  currentPrice: number = 0;
  priceChangePercentage24h: number = 0;

  constructor(
    id: string,
    name: string,
    symbol: string,
    image: string,
    currentPrice: number,
    priceChangePercentage24h: number
  ) {
    this.id = id;
    this.name = name;
    this.symbol = symbol;
    this.image = image;
    this.currentPrice = currentPrice;
    this.priceChangePercentage24h = priceChangePercentage24h;
  }

  // Java'ya veri göndermen gerekirse (örneğin favoriye eklemek için) bu metodu kullanabilirsin
  bindData(): any {
    return {
      id: this.id,
      name: this.name,
      symbol: this.symbol,
      image: this.image,
      currentPrice: this.currentPrice,
      priceChangePercentage24h: this.priceChangePercentage24h
    };
  }
}