import type { FurnitureModelKey } from '../data/siteData'
import { IvorySofaGLB } from './IvorySofaGLB'
import {
  AureliaDiningSculpted,
  FormaTVWallSculpted,
  MilanoSofaSculpted,
  NeroCoffeeTableSculpted,
  PrismaChandelierSculpted,
  VetroPietraSculpted,
} from './SculptedFurniture'

interface ProductModelProps {
  modelKey: FurnitureModelKey
  accentColor?: string
}

/**
 * Every model is normalised so that its lowest point sits at y = 0 (the floor).
 * The chandelier hangs from a ceiling point, so it is lifted to a fixed height.
 */
export function ProductModel({ modelKey, accentColor }: ProductModelProps) {
  switch (modelKey) {
    case 'siena':
      return <IvorySofaGLB upholsteryColor={accentColor ?? '#FFFFFF'} />
    case 'vega':
      return (
        <IvorySofaGLB
          upholsteryColor={accentColor ?? '#9A9DA3'}
          leatherColor="#B88766"
        />
      )
    case 'nero':
      return <NeroCoffeeTableSculpted woodColor={accentColor ?? '#E8D2BC'} scale={1.1} />
    case 'prisma':
      return <PrismaChandelierSculpted position={[0, 2.1, 0]} accentColor={accentColor} />
    case 'milano':
      return <MilanoSofaSculpted accentColor={accentColor} />
    case 'aurelia':
      return <AureliaDiningSculpted accentColor={accentColor} />
    case 'forma':
      return <FormaTVWallSculpted accentColor={accentColor} scale={0.7} />
    case 'vetroPietra':
      return <VetroPietraSculpted accentColor={accentColor} scale={1.35} />
  }
}
