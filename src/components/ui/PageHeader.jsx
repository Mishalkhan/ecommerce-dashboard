import React from 'react'

const PageHeader = ({ title, subtitle }) => (
  <div className="space-y-1">
    <h1 className="text-2xl font-semibold text-gray-800">{title}</h1>
    <p className="text-sm text-gray-500">{subtitle}</p>
  </div>
)

export default PageHeader
