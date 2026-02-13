import React from 'react'

// Small inline SVG icon components so FeaturesCard doesn't depend on external icon libs
const PackageIcon = ({ className = '', ...props }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M21 16V8a2 2 0 0 0-1-1.732l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.732l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M7 7.5l5 3 5-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const MapPinIcon = ({ className = '', ...props }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M21 10c0 6-9 13-9 13S3 16 3 10a9 9 0 1 1 18 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const CloudIcon = ({ className = '', ...props }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M20 17.58A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 4 16.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const MailIcon = ({ className = '', ...props }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M22 12v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22 7l-10 7L2 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

export default function FeaturesCard() {
  const features = [
    {
      icon: PackageIcon,
      title: 'Free shipping',
      subtitle: 'Oh, and we updated our return policy',
    },
    {
      icon: MapPinIcon,
      title: 'Ref stores',
      subtitle: "We're all over the place",
    },
    {
      icon: CloudIcon,
      title: 'Committed to climate action',
      subtitle: 'And we have big plans',
    },
    {
      icon: MailIcon,
      title: 'Customer love',
      subtitle: 'We got you via email or text',
    },
  ]

  return (
    <div className="w-full bg-pink-50 py-8 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <feature.icon className="w-6 h-6 mb-3 text-gray-800" />
            <h3 className="font-medium text-gray-900 mb-1">{feature.title}</h3>
            <p className="text-sm text-gray-600">{feature.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  )
}