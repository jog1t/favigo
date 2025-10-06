// Simple main.js for the example app
console.log('🎨 Favicon Plugin Test App loaded!')

// Add some interactive functionality
document.addEventListener('DOMContentLoaded', () => {
  console.log('✅ App initialized')

  // Add click handler to favicon preview
  const faviconImg = document.querySelector('.favicon')
  if (faviconImg) {
    faviconImg.addEventListener('click', () => {
      alert('This is the generated favicon! Check different builds to see variants.')
    })
  }
})
