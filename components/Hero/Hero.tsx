import Image from 'next/image'
import React from 'react'
import styles from './Hero.module.css'

interface HeroProps {
  title: string;
  subtitle?: string;
  duration?: string;
  imageSrc: string;
}

export default function Hero({
    title,
    subtitle,
    duration,
    imageSrc
}: HeroProps) {
  return (
    <section className={styles.hero}>
        <div className={`${styles.container} container`}>
            <div className={styles.content}>
                <h1>{title}</h1>
                {subtitle && <p>{subtitle}</p>}
                {duration && (
                    <span className={styles.label}>
                        <Image
                            src="/clock.svg"
                            alt="Clock icon"
                            width={16}
                            height={16}
                        />
                        {duration}
                    </span>
                )}
            </div>
        </div>
        <Image
            src={imageSrc}
            alt=""
            width={173}
            height={290}
        />
    </section>
  )
}