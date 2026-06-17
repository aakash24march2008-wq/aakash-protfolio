import CountUpImport from 'react-countup'

const CountUp = CountUpImport.default ?? CountUpImport

export default function AnimatedCounter(props) {
  return <CountUp {...props} />
}
