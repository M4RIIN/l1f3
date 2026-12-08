import { Portfolio } from '../domain/portfolio';
import { PortfolioRepository } from './ports/portfolio-repository';

export class GetPortfolio {
  constructor(private readonly portfolios: PortfolioRepository) {}

  execute(): Portfolio {
    return this.portfolios.load();
  }
}
