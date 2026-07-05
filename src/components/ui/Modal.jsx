import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { createPortal } from 'react-dom'

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  showClose = true,
}) {
  const overlayRef = useRef(null)

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.addEventListener('keydown', handleEsc)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleEsc)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose()
  }

  const sizes = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    full: 'max-w-4xl',
  }

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={overlayRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleOverlayClick}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className={`
              w-full ${sizes[size]} bg-white rounded-neo-lg 
              shadow-neo-xl border-3 border-black
              max-h-[90vh] overflow-hidden flex flex-col
            `}
          >
            {title && (
              <div className="flex items-center justify-between p-4 border-b-3 border-black">
                <h2 className="font-heading font-bold text-xl">{title}</h2>
                {showClose && (
                  <button
                    onClick={onClose}
                    className="w-8 h-8 rounded-neo border-3 border-black bg-gray-100
                             hover:bg-gray-200 flex items-center justify-center"
                  >
                    ✕
                  </button>
                )}
              </div>
            )}
            <div className="p-4 overflow-y-auto flex-1">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )

  return createPortal(modalContent, document.body)
}

export function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm',
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'primary',
}) {
  const variantClasses = {
    primary: 'bg-primary text-white',
    secondary: 'bg-secondary text-white',
    error: 'bg-error text-white',
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <p className="text-gray-600 mb-6">{message}</p>
      <div className="flex gap-3 justify-end">
        <button
          onClick={onClose}
          className="px-4 py-2 rounded-neo border-3 border-black bg-gray-100
                   font-heading font-bold hover:bg-gray-200 transition-all"
        >
          {cancelText}
        </button>
        <button
          onClick={() => {
            onConfirm()
            onClose()
          }}
          className={`px-4 py-2 rounded-neo border-3 border-black font-heading font-bold
                     hover:shadow-neo-sm transition-all ${variantClasses[variant]}`}
        >
          {confirmText}
        </button>
      </div>
    </Modal>
  )
}

export function Toast({
  message,
  type = 'info',
  onClose,
  duration = 3000,
}) {
  const typeConfig = {
    info: { bg: 'bg-secondary', icon: '💡' },
    success: { bg: 'bg-success', icon: '✅' },
    error: { bg: 'bg-error', icon: '❌' },
    warning: { bg: 'bg-accent-yellow', icon: '⚠️' },
  }

  const config = typeConfig[type] || typeConfig.info

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(onClose, duration)
      return () => clearTimeout(timer)
    }
  }, [duration, onClose])

  return (
    <motion.div
      initial={{ opacity: 0, y: -50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -50, scale: 0.9 }}
      className={`
        fixed top-4 left-1/2 -translate-x-1/2 z-50
        px-6 py-4 rounded-neo-lg border-3 border-black shadow-neo-lg
        ${config.bg} text-white
        flex items-center gap-3
      `}
    >
      <span className="text-2xl">{config.icon}</span>
      <span className="font-medium">{message}</span>
      <button
        onClick={onClose}
        className="ml-4 w-6 h-6 rounded-full bg-black/20 hover:bg-black/30
                 flex items-center justify-center text-sm"
      >
        ✕
      </button>
    </motion.div>
  )
}

export function ToastContainer({ toasts, removeToast }) {
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
      <AnimatePresence>
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            {...toast}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}

export function useToast() {
  const [toasts, setToasts] = useState([])

  const addToast = (message, type = 'info', duration = 3000) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, message, type, duration }])
  }

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }

  return { toasts, addToast, removeToast }
}

import { useState } from 'react'