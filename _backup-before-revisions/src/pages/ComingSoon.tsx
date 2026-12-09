import { Button } from '../components/Button'
import { usePageMeta } from '../hooks/usePageMeta'

export default function ComingSoon({ title }: { title: string }) {
  usePageMeta(`${title} | Boujee Foods`)
  return (
    <section className="flex min-h-[80svh] items-center bg-charcoal pt-32 pb-20">
      <div className="container-x text-center">
        <p className="eyebrow">In progress</p>
        <h1 className="display mt-6 text-6xl md:text-8xl">{title}</h1>
        <p className="mx-auto mt-6 max-w-md text-cream/65">
          This page is built after the homepage has been reviewed.
        </p>
        <div className="mt-10 flex justify-center">
          <Button to="/" variant="outline">Back to home</Button>
        </div>
      </div>
    </section>
  )
}
