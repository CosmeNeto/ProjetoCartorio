
import { useState } from 'react'
import {
  ArrowRight,
  Landmark,
  LockKeyhole,
  UserRound,
} from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { AuthLayout } from '../layouts/AuthLayout'
import { Button } from '../components/ui/Button'
import { FeedbackMessage } from '../components/ui/FeedbackMessage'
import { Input } from '../components/ui/Input'
import { PasswordInput } from '../components/ui/PasswordInput'

const loginSchema = z.object({
  dominio: z.string().trim().min(1, 'Informe o domínio.'),
  usuario: z.string().trim().min(1, 'Informe o usuário.'),
  senha: z.string().min(1, 'Informe a senha.'),
})

type LoginFormValues = z.infer<typeof loginSchema>

type LoginPageProps = {
  onLoginSuccess: () => void
}

export function LoginPage({ onLoginSuccess }: LoginPageProps) {
  const [mostrarErroCredenciais, setMostrarErroCredenciais] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  })

  // Função para simular a validação das credenciais de login
  function onSubmit(dados: LoginFormValues) {
    const credenciaisValidas =
      dados.dominio === 'cartorio' &&
      dados.usuario === 'teste' &&
      dados.senha === 'teste123'

    if (credenciaisValidas) {
      setMostrarErroCredenciais(false)
      onLoginSuccess()
      return
    }

    setMostrarErroCredenciais(true)
  }

  return (
    <AuthLayout>
      <div className="space-y-8">
        {/* Cabeçalho do formulário */}
        <div className="space-y-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-white">
            <LockKeyhole size={25} />
          </div>

          <div>
            <p className="mb-3 text-sm font-bold tracking-[0.16em] text-brand">
              ACESSO INSTITUCIONAL
            </p>

            <h2 className="font-display text-[clamp(2rem,3.2vw,3rem)] font-extrabold leading-tight tracking-[-.065em] text-ink">
              Bem-vindo ao
              <br />
              NascerPB
            </h2>

            <p className="mt-2 text-[15px] leading-6 text-muted">
              Informe seus dados para acessar a plataforma.
            </p>
          </div>
        </div>

        {/* Formulário */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          onChange={() => setMostrarErroCredenciais(false)}
          noValidate
          className="space-y-5"
        >
          {/* Domínio */}
          <Input
            label="Domínio"
            icon={<Landmark size={16} aria-hidden="true" />}
            placeholder="Informe o domínio"
            autoComplete="organization"
            required
            error={errors.dominio?.message}
            {...register('dominio')}
          />

          {/* Usuário */}
          <Input
            label="Usuário"
            icon={<UserRound size={16} aria-hidden="true" />}
            placeholder="Informe seu usuário"
            autoComplete="username"
            required
            error={errors.usuario?.message}
            {...register('usuario')}
          />

          {/* Senha */}
          <PasswordInput
            label="Senha"
            icon={<LockKeyhole size={16} aria-hidden="true" />}
            placeholder="Informe sua senha"
            required
            error={errors.senha?.message}
            {...register('senha')}
          />

          {/* Erro de credenciais */}
          {mostrarErroCredenciais && (
            <FeedbackMessage type="error">
              Domínio, usuário ou senha incorretos. Verifique seus dados e tente
              novamente.
            </FeedbackMessage>
          )}

          {/* Acesso */}
          <Button type="submit" className="w-full">
            Entrar
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </form>
      </div>
    </AuthLayout>
  )
}
