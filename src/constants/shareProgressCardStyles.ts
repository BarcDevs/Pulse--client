import type { CSSProperties } from 'react'

export const cardStyle: CSSProperties = {
    width: 'min(37.5em, 100%)',
    background: 'linear-gradient(135deg, #e8f4fd 0%, #d9f0ff 50%, #e6f5f2 100%)',
    padding: '2em',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    color: '#1a2b3c',
    boxSizing: 'border-box',
    borderRadius: '1em',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
    border: '0.125em solid #4a90e2'
}

export const headerStyle: CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '1em',
    marginBottom: '1.5em'
}

export const logoStyle: CSSProperties = {
    height: '3em',
    width: 'auto'
}

export const titleWrapperStyle: CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25em',
    flex: 1
}

export const titleStyle: CSSProperties = {
    fontSize: '1.125em',
    fontWeight: '600',
    margin: 0,
    color: '#000000'
}

export const streakPillStyle: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.375em',
    backgroundColor: '#e6f5f2',
    color: '#006b5b',
    padding: '0.375em 0.875em',
    borderRadius: '999px',
    fontSize: '0.8125em',
    fontWeight: '600',
    width: 'fit-content'
}

export const chartWrapperStyle: CSSProperties = {
    marginBottom: '2em',
    height: '12.5em'
}

export const statsGridStyle: CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '1em',
    marginBottom: '1.5em'
}

export const statCardStyle: CSSProperties = {
    textAlign: 'center',
    padding: '1em',
    backgroundColor: '#e6f5f2',
    borderRadius: '0.75em',
    border: '1px solid #c0e5dd'
}

export const statValueStyle: CSSProperties = {
    fontSize: '2em',
    fontWeight: '700',
    color: '#006b5b',
    margin: '0 0 0.25em 0'
}

export const statLabelStyle: CSSProperties = {
    fontSize: '0.8125em',
    color: '#00a896',
    margin: 0,
    fontWeight: '500'
}

export const footerStyle: CSSProperties = {
    textAlign: 'center',
    borderTop: '0.125em solid #4a90e2',
    paddingTop: '1em'
}

export const taglineStyle: CSSProperties = {
    fontSize: '0.9375em',
    fontWeight: '700',
    color: '#005da7',
    margin: '0 0 0.5em 0'
}

export const ctaStyle: CSSProperties = {
    fontSize: '0.75em',
    color: '#4a90e2',
    margin: 0,
    fontWeight: '500'
}
