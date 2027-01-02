import { declarationListSchema} from '@/models/declaration'
import type {Declaration} from '@/models/declaration'

export async function fetchDeclarations(): Promise<Declaration[]> {
    const response = await fetch('/api/declarations')
  
    if (!response.ok) {
        const problem = await response.json()
        throw new Error(problem.detail)
    }

    const data = await response.json()
    return declarationListSchema.parse(data)
}