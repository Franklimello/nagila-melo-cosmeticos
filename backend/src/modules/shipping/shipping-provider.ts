import type {
  ShippingCalculationInput,
  ShippingOption,
  ShippingProvider,
} from "@/modules/shipping/shipping.types";

const FREE_SHIPPING_THRESHOLD_CENTS = 25000; // R$ 250,00

export class DefaultShippingProvider implements ShippingProvider {
  readonly name = "Correios / Padrão Nacional";

  async calculateRates(input: ShippingCalculationInput): Promise<ShippingOption[]> {
    const cleanZip = input.zipCode.replace(/\D/g, "");
    const firstDigit = cleanZip.charAt(0);
    const subtotal = input.subtotalCents ?? 0;
    const qualifiesForFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD_CENTS;

    let pacPrice = 1990;
    let pacMinDays = 4;
    let pacMaxDays = 7;

    let sedexPrice = 3290;
    let sedexMinDays = 2;
    let sedexMaxDays = 3;

    switch (firstDigit) {
      case "0":
      case "1":
      case "2":
      case "3":
        // Sudeste (SP, RJ, ES, MG)
        pacPrice = 1490;
        pacMinDays = 3;
        pacMaxDays = 5;
        sedexPrice = 2490;
        sedexMinDays = 1;
        sedexMaxDays = 2;
        break;

      case "8":
      case "9":
        // Sul (PR, SC, RS)
        pacPrice = 1890;
        pacMinDays = 4;
        pacMaxDays = 6;
        sedexPrice = 3190;
        sedexMinDays = 2;
        sedexMaxDays = 3;
        break;

      case "7":
        // Centro-Oeste (DF, GO, MT, MS, TO)
        pacPrice = 2290;
        pacMinDays = 5;
        pacMaxDays = 7;
        sedexPrice = 3790;
        sedexMinDays = 2;
        sedexMaxDays = 4;
        break;

      case "4":
      case "5":
        // Nordeste (BA, SE, PE, AL, PB, RN)
        pacPrice = 2590;
        pacMinDays = 6;
        pacMaxDays = 9;
        sedexPrice = 4390;
        sedexMinDays = 3;
        sedexMaxDays = 5;
        break;

      case "6":
        // Norte / Meio-Norte (CE, PI, MA, PA, AM, AP, RO, AC, RR)
        pacPrice = 3190;
        pacMinDays = 8;
        pacMaxDays = 12;
        sedexPrice = 5490;
        sedexMinDays = 4;
        sedexMaxDays = 6;
        break;

      default:
        break;
    }

    const options: ShippingOption[] = [
      {
        id: "pac",
        name: qualifiesForFreeShipping ? "PAC - Frete Grátis" : "PAC - Econômico",
        carrier: "Correios",
        price: qualifiesForFreeShipping ? 0 : pacPrice,
        estimatedDaysMin: pacMinDays,
        estimatedDaysMax: pacMaxDays,
        isFree: qualifiesForFreeShipping,
      },
      {
        id: "sedex",
        name: "SEDEX - Expresso",
        carrier: "Correios",
        price: sedexPrice,
        estimatedDaysMin: sedexMinDays,
        estimatedDaysMax: sedexMaxDays,
        isFree: false,
      },
    ];

    return options;
  }
}

export const defaultShippingProvider = new DefaultShippingProvider();
