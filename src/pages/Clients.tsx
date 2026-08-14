import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, ArrowRight, Users } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { ClientForm } from '@/components/clients/ClientForm'
import { useClientsStore } from '@/store/clients'
import { toast } from '@/components/ui/Toast'
import type { Client } from '@/types'

export function Clients() {
  const { clients, fetchAll, create, loading } = useClientsStore()
  const [search, setSearch] = useState('')
  const [showAdd, setShowAdd] = useState(false)

  useEffect(() => { fetchAll() }, [])

  const filtered = clients.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone?.includes(search) ||
    c.email?.toLowerCase().includes(search.toLowerCase())
  )

  const handleCreate = async (data: Partial<Client>) => {
    await create(data)
    setShowAdd(false)
    toast('Cliente adicionado com sucesso!')
  }

  return (
    <div className="p-5 md:p-8 max-w-3xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 fade-up">
        <div>
          <h1 className="text-2xl font-bold font-heading text-white">Clientes</h1>
          <p className="text-sm text-text-muted mt-0.5">{clients.length} cliente{clients.length !== 1 ? 's' : ''} cadastrado{clients.length !== 1 ? 's' : ''}</p>
        </div>
        <Button size="sm" onClick={() => setShowAdd(true)}>
          <Plus size={14} /> Novo
        </Button>
      </div>

      {/* Search */}
      <div className="relative mb-6 fade-up fade-up-delay-1">
        <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim" />
        <input
          className="w-full pl-10 pr-4 py-3 rounded-[10px] text-sm text-white bg-white/5 border border-border focus:outline-none focus:border-brand transition-all placeholder:text-text-dim"
          placeholder="Buscar por nome, telefone ou e-mail..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* List */}
      {loading ? (
        <div className="flex flex-col gap-3">
          {Array.from({ length: 5 }).map((_, i) => <div key={i} className="skeleton h-20 rounded-2xl" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass rounded-2xl p-10 text-center fade-up fade-up-delay-2">
          <Users size={36} className="text-text-dim mx-auto mb-3" />
          <p className="text-sm text-text-muted">
            {search ? 'Nenhum cliente encontrado' : 'Nenhum cliente ainda'}
          </p>
          {!search && (
            <Button size="sm" className="mt-4" onClick={() => setShowAdd(true)}>
              <Plus size={14} /> Adicionar cliente
            </Button>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-3 fade-up fade-up-delay-2">
          {filtered.map((client) => (
            <Link key={client.id} to={`/clientes/${client.id}`}>
              <div className="glass rounded-2xl px-5 py-4 flex items-center justify-between hover:border-brand-border transition-all group">
                <div className="flex items-center gap-4">
                  <div className="size-11 rounded-full bg-gradient-to-br from-brand/30 to-brand-light/20 border border-brand-border flex items-center justify-center text-sm font-bold text-brand-light shrink-0">
                    {client.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{client.name}</p>
                    <p className="text-xs text-text-muted mt-0.5">{client.goal ?? 'Sem objetivo definido'}</p>
                    {client.phone && <p className="text-xs text-text-dim mt-0.5">{client.phone}</p>}
                  </div>
                </div>
                <ArrowRight size={15} className="text-text-dim group-hover:text-brand transition-colors shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      )}

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Novo cliente">
        <ClientForm onSubmit={handleCreate} onCancel={() => setShowAdd(false)} />
      </Modal>
    </div>
  )
}
