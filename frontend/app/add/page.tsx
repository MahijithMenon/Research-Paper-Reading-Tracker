import { PaperForm } from '@/components/papers/PaperForm';

export default function AddPaperPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Add New Paper</h1>
        <p className="text-muted-foreground mt-1">
          Add a new research paper to your tracking library
        </p>
      </div>
      <PaperForm />
    </div>
  );
}