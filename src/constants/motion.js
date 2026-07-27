export const DURATION = {
  micro: 150,
  fast: 250,
  entrance: 450,
  transition: 300,
  slow: 800,
  stagger: 80,
  staggerSlow: 120,
}

export const EASE = {
  out: 'power2.out',
  inOut: 'power2.inOut',
  in: 'power2.in',
  smooth: 'power3.out',
  bounce: 'back.out(1.4)',
  spring: 'elastic.out(1, 0.4)',
}

export const STAGGER = {
  fast: { delay: (i) => i * 60 },
  normal: { delay: (i) => i * 80 },
  slow: { delay: (i) => i * 120 },
}
