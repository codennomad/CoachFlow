import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Users, Dumbbell, Plus, ArrowRight, Calendar } from 'lucide-react'
import { StatCard } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useClientsStore } from '@/store/clients'
import { useAuthStore } from '@/store/auth'

export function Dashboard() {
  const { clients, fetchAll, loading } = useClientsStore()
  const { trainerName } = useAuthStore()

  useEffect(() => { fetchAll() }, [])

  const recentClients = [...clients].sort((a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  ).slice(0, 5)

  const today = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <div className="p-5 md:p-8 max-w-4xl">
      {/* Header */}
      <div className="mb-8 fade-up">
        <p className="text-xs text-text-muted uppercase tracking-widest mb-1">{today}</p>
        <h1 className="text-2xl md:text-3xl font-bold font-heading text-white">
          Olá, <span className="gradient-text">{trainerName?.split(' ')[0] ?? 'Trainer'}</span> 👋
        </h1>
        <p className="text-sm text-text-muted mt-1">Bem-vinda ao seu painel de treinos</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8 fade-up fade-up-delay-1">
        <StatCard
          label="Clientes ativos"
          value={loading ? '–' : clients.length}
          icon={<Users size={18} />}
          accent
        />
        <StatCard
          label="Planos criados"
          value={loading ? '–' : clients.reduce((acc, c) => acc + (c.plans?.length ?? 0), 0)}
          icon={<Dumbbell size={18} />}
        />
        <StatCard
          label="Exercícios"
          value="90+"
          sub="na biblioteca"
          icon={<Calendar size={18} />}
        />
      </div>

      {/* Quick actions */}
      <div className="mb-8 fade-up fade-up-delay-2">
        <p className="text-xs font-medium text-text-muted uppercase tracking-widest mb-3">Ações rápidas</p>
        <div className="flex flex-wrap gap-3">
          <Link to="/clientes">
            <Button variant="primary" size="sm">
              <Plus size={14} /> Novo cliente
            </Button>
          </Link>
          <Link to="/exercicios">
            <Button variant="ghost" size="sm">
              <Dumbbell size={14} /> Biblioteca
            </Button>
          </Link>
        </div>
      </div>

      {/* Recent clients */}
      <div className="fade-up fade-up-delay-3">
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs font-medium text-text-muted uppercase tracking-widest">Clientes recentes</p>
          <Link to="/clientes" className="flex items-center gap-1 text-xs text-brand hover:text-brand-light transition-colors">
            Ver todos <ArrowRight size={12} />
          </Link>
        </div>

        {loading ? (
          <div className="flex flex-col gap-2">
            {Array.from({ length: 4 }).map((_, i) => <div key={i} className="skeleton h-16 rounded-xl" />)}
          </div>
        ) : recentClients.length === 0 ? (
          <div className="glass rounded-2xl p-8 text-center">
            <Dumbbell size={32} className="text-text-dim mx-auto mb-3" />
            <p className="text-sm text-text-muted">Nenhum cliente ainda</p>
            <Link to="/clientes" className="mt-4 inline-block">
              <Button size="sm"><Plus size={14} /> Adicionar primeiro cliente</Button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {recentClients.map((client) => (
              <Link key={client.id} to={`/clientes/${client.id}`}>
                <div className="glass rounded-xl px-4 py-3 flex items-center justify-between hover:border-brand-border transition-all group">
                  <div className="flex items-center gap-3">
                    <div className="size-9 rounded-full bg-brand/20 border border-brand-border flex items-center justify-center text-sm font-semibold text-brand-light">
                      {client.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{client.name}</p>
                      <p className="text-xs text-text-dim">{client.goal ?? 'Sem objetivo definido'}</p>
                    </div>
                  </div>
                  <ArrowRight size={14} className="text-text-dim group-hover:text-brand transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
