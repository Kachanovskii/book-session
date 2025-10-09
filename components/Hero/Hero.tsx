import Image from 'next/image'
import React from 'react'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
        <div className={`${styles.container} container`}>
            <div className={styles.content}>
                <h1>Cool session</h1>
                <p>Additional type</p>
                <span className={styles.label}>
                    <Image
                        src="/clock.svg"
                        alt="Clock icon"
                        width={16}
                        height={16}
                    />
                    30 min 
                </span>
            </div>
        </div>
        <Image
            src="/images/hero.png"
            alt=""
            width={173}
            height={290}
        />
    </section>
  )
}