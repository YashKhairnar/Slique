import Navbar from "../UIComponents/Navbar"
import { ModelRecruitmentSummaryForm } from "../UIComponents/model-recruitment-summary-form"

export default function ModelRecruitmentSummaryPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <ModelRecruitmentSummaryForm />
        </div>
      </main>
    </div>
  )
}

