import { CartesianGrid, Label, XAxis, YAxis } from 'recharts';

const axisStyle = { tickLine: false, axisLine: false, fontSize: 12, stroke: '#737373' } as const;

export function grid() {
  return <CartesianGrid stroke="#e5e5e5" strokeDasharray="4 4" />;
}

export function timeAxis(format: (time: number) => string, label: string, rangeStart: number, leaveRoom: boolean) {
  return (
    <XAxis
      {...axisStyle}
      dataKey="time"
      type="number"
      scale="time"
      tickFormatter={format}
      minTickGap={40}
      height={45}
      domain={['dataMin', (max: number) => (leaveRoom ? max + (max - rangeStart) * 0.12 : max)]}
    >
      <Label value={label} position="insideBottom" fontSize={13} />
    </XAxis>
  );
}

export function countAxis(label: string) {
  return (
    <YAxis {...axisStyle} width={48}>
      <Label value={label} angle={-90} position="insideLeft" fontSize={13} />
    </YAxis>
  );
}
