import React from 'react'
import styles from './ConfirmButton.module.css'

interface ConfirmButtonProps {
    disabled?: boolean;
    onClick?: () => void;
}

export default function ConfirmButton( { disabled, onClick }: ConfirmButtonProps ) {
  return (
    <button
        className={styles.button}
        onClick={onClick}
        disabled={disabled}
    >
        Confirm
    </button>
  )
}