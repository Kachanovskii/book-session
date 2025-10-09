import React, { ReactNode } from 'react'
import styles from "./PanelWrapper.module.css";

interface PanelWrapperProps {
  children: ReactNode
}

export default function PanelWrapper({ children }: PanelWrapperProps) {
  return (
    <div className={styles.panelWrapper}>{children}</div>
  )
}