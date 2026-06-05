'use client'
import { useDispatch } from 'react-redux';
import { decrement, increment, resetValue } from '../features/countSlice/countSlide';
import { Button } from './ui/button';

export default function ButtonComponent() {
    const dispatch = useDispatch();
  return (
    <div>
        <Button onClick={() => dispatch(increment())}>Increment</Button>
        <Button onClick={() => dispatch(decrement())}>Decrement</Button>
        <Button onClick={() => dispatch(resetValue())}>Reset</Button>
    </div>
  )
}
