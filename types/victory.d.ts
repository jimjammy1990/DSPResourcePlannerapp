declare module 'victory-native' {
  import { ComponentType } from 'react';
  import { VictoryChartProps } from 'victory';

  export interface VictoryChartExtendedProps extends VictoryChartProps {
    children?: React.ReactNode;
    domainPadding?: number;
  }

  export const VictoryChart: ComponentType<VictoryChartExtendedProps>;
  export * from 'victory';
}