import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { BUILD_BY_ID } from '../data/builds'
import { analyzeParty, PARTY_SIZE } from '../lib/party'
import type { Ability, Build, ResourceId } from '../types'

export interface Assignment {
  buildId: string
  ability: Ability
}

interface PersistedState {
  partyIds: string[]
  assignments: Partial<Record<ResourceId, Assignment>>
  hirelingScout?: boolean
}

interface PartyContextValue {
  partyIds: string[]
  partyBuilds: Build[]
  assignments: Partial<Record<ResourceId, Assignment>>
  hirelingScout: boolean
  setHirelingScout: (value: boolean) => void
  addBuild: (id: string) => void
  removeBuild: (id: string) => void
  toggleBuild: (id: string) => void
  clearParty: () => void
  isInParty: (id: string) => boolean
  setAssignment: (resourceId: ResourceId, assignment: Assignment) => void
  clearAssignment: (resourceId: ResourceId) => void
  effectiveAssignment: (resourceId: ResourceId) => Assignment | null
}

const STORAGE_KEY = 'bg3-build-foundry:party:v1'

const PartyContext = createContext<PartyContextValue | null>(null)

function loadState(): PersistedState {
  if (typeof window === 'undefined') return { partyIds: [], assignments: {} }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return { partyIds: [], assignments: {} }
    const parsed = JSON.parse(raw) as PersistedState
    const partyIds = (parsed.partyIds ?? []).filter((id) => BUILD_BY_ID[id])
    return { partyIds, assignments: parsed.assignments ?? {}, hirelingScout: Boolean(parsed.hirelingScout) }
  } catch {
    return { partyIds: [], assignments: {} }
  }
}

export function PartyProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(() => loadState())

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const partyBuilds = useMemo(
    () => state.partyIds.map((id) => BUILD_BY_ID[id]).filter(Boolean),
    [state.partyIds],
  )

  const analysis = useMemo(
    () => analyzeParty(partyBuilds, { hirelingScout: Boolean(state.hirelingScout) }),
    [partyBuilds, state.hirelingScout],
  )

  const value = useMemo<PartyContextValue>(() => {
    const addBuild = (id: string) => {
      if (!BUILD_BY_ID[id]) return
      setState((prev) => {
        if (prev.partyIds.includes(id) || prev.partyIds.length >= PARTY_SIZE) return prev
        return { ...prev, partyIds: [...prev.partyIds, id] }
      })
    }
    const removeBuild = (id: string) => {
      setState((prev) => ({
        ...prev,
        partyIds: prev.partyIds.filter((existing) => existing !== id),
      }))
    }
    const toggleBuild = (id: string) => {
      setState((prev) => {
        if (prev.partyIds.includes(id)) {
          return { ...prev, partyIds: prev.partyIds.filter((existing) => existing !== id) }
        }
        if (prev.partyIds.length >= PARTY_SIZE) return prev
        return { ...prev, partyIds: [...prev.partyIds, id] }
      })
    }
    const clearParty = () => setState((prev) => ({ ...prev, partyIds: [] }))
    const isInParty = (id: string) => state.partyIds.includes(id)
    const setHirelingScout = (value: boolean) => {
      setState((prev) => ({ ...prev, hirelingScout: value }))
    }
    const setAssignment = (resourceId: ResourceId, assignment: Assignment) => {
      setState((prev) => ({
        ...prev,
        assignments: { ...prev.assignments, [resourceId]: assignment },
      }))
    }
    const clearAssignment = (resourceId: ResourceId) => {
      setState((prev) => {
        const next = { ...prev.assignments }
        delete next[resourceId]
        return { ...prev, assignments: next }
      })
    }
    const effectiveAssignment = (resourceId: ResourceId): Assignment | null => {
      const manual = state.assignments[resourceId]
      if (manual && state.partyIds.includes(manual.buildId)) return manual
      const recommendation = analysis.recommendations.find(
        (r) => r.resourceId === resourceId,
      )
      if (!recommendation || !recommendation.buildId) return null
      return { buildId: recommendation.buildId, ability: recommendation.ability }
    }

    return {
      partyIds: state.partyIds,
      partyBuilds,
      assignments: state.assignments,
      hirelingScout: Boolean(state.hirelingScout),
      setHirelingScout,
      addBuild,
      removeBuild,
      toggleBuild,
      clearParty,
      isInParty,
      setAssignment,
      clearAssignment,
      effectiveAssignment,
    }
  }, [state, partyBuilds, analysis])

  return <PartyContext.Provider value={value}>{children}</PartyContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useParty(): PartyContextValue {
  const ctx = useContext(PartyContext)
  if (!ctx) throw new Error('useParty must be used inside PartyProvider')
  return ctx
}
