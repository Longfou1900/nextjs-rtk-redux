"use client"
import React from 'react'
import { useAppSelector } from '../store/hooks'

export default function GetCountConponent() {
    const count = useAppSelector((value) => value.count.value)
  return (
    <div>
      Count : {count}
    </div>
  )
}
