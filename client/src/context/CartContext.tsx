import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  type ReactNode,
} from 'react'
import {
  addCartItem as addCartItemRequest,
  getCart,
  getErrorMessage,
  removeCartItem as removeCartItemRequest,
} from '../services/api'
import type { Cart } from '../types/api'
import { useAuth } from './AuthContext'

type CartStatus = 'idle' | 'loading' | 'ready' | 'error'

interface CartState {
  cart: Cart | null
  status: CartStatus
  loadError: string | null
  mutationError: string | null
}

type CartAction =
  | { type: 'loading' }
  | { type: 'loaded'; cart: Cart }
  | { type: 'load-failed'; error: string }
  | { type: 'mutation-loading' }
  | { type: 'mutation-failed'; error: string }
  | { type: 'mutation-cleared' }
  | { type: 'reset' }

interface CartContextValue {
  state: CartState
  refreshCart: () => Promise<void>
  addItem: (productId: string) => Promise<void>
  removeItem: (productId: string) => Promise<void>
}

const initialState: CartState = {
  cart: null,
  status: 'idle',
  loadError: null,
  mutationError: null,
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'loading':
      return { ...state, status: 'loading', loadError: null }
    case 'loaded':
      return {
        cart: action.cart,
        status: 'ready',
        loadError: null,
        mutationError: null,
      }
    case 'load-failed':
      return {
        ...state,
        status: 'error',
        loadError: action.error,
      }
    case 'mutation-loading':
      return { ...state, mutationError: null }
    case 'mutation-failed':
      return {
        ...state,
        status: state.cart ? 'ready' : state.status,
        mutationError: action.error,
      }
    case 'mutation-cleared':
      return { ...state, mutationError: null }
    case 'reset':
      return initialState
  }
}

const CartContext = createContext<CartContextValue | null>(null)

interface CartProviderProps {
  children: ReactNode
}

export function CartProvider({ children }: CartProviderProps) {
  const { status: authStatus, user } = useAuth()
  const [state, dispatch] = useReducer(cartReducer, initialState)

  const refreshCart = useCallback(async () => {
    dispatch({ type: 'loading' })
    try {
      const cart = await getCart()
      dispatch({ type: 'loaded', cart })
    } catch (error) {
      dispatch({ type: 'load-failed', error: getErrorMessage(error) })
      throw error
    }
  }, [])

  const addItem = useCallback(
    async (productId: string) => {
      dispatch({ type: 'mutation-loading' })
      try {
        const cart = await addCartItemRequest({ productId })
        dispatch({ type: 'loaded', cart })
      } catch (error) {
        dispatch({ type: 'mutation-failed', error: getErrorMessage(error) })
        throw error
      }
    },
    [],
  )

  const removeItem = useCallback(
    async (productId: string) => {
      dispatch({ type: 'mutation-loading' })
      try {
        await removeCartItemRequest(productId)
      } catch (error) {
        dispatch({ type: 'mutation-failed', error: getErrorMessage(error) })
        throw error
      }
      await refreshCart()
    },
    [refreshCart],
  )

  useEffect(() => {
    if (authStatus === 'ready' && user) {
      void refreshCart().catch(() => undefined)
    } else if (authStatus === 'ready') {
      dispatch({ type: 'reset' })
    }
  }, [authStatus, refreshCart, user])

  return (
    <CartContext.Provider value={{ state, refreshCart, addItem, removeItem }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider.')
  }
  return context
}
