import { notFound } from 'next/navigation'
import { isOwner } from '../../lib/admin.server'
import { privateDb } from '../../lib/data.server'
import { studyDate } from '../../lib/study-plan'
import { reportDates, type Report } from '../../lib/metrics'
import Dashboard from './dashboard'

export const metadata = { title:'Super Admin', robots:{index:false,follow:false} }
export const dynamic = 'force-dynamic'

export default async function SuperAdmin({ searchParams }: { searchParams:Promise<{de?:string;ate?:string}> }) {
  if (!await isOwner()) notFound()
  const query = await searchParams
  const today = studyDate()
  const dates = reportDates(String(query.de??''),String(query.ate??''),today)
  let report: Report | undefined
  let registered:number|undefined
  try {
    const {data,error} = await privateDb().rpc('study_dashboard',{ first_day:dates.from, last_day:dates.to })
    if (!error && data) report = data
  } catch { /* Display unavailability instead of fabricating a zero balance. */ }
  if(report) {
    try {
      const { data,error } = await privateDb().auth.admin.listUsers({page:1,perPage:1})
      if(!error && 'total' in data && Number.isSafeInteger(data.total) && data.total>=report.members && data.total>=data.users.length) registered=data.total
    } catch { /* Registration totals are independent of the ledger. */ }
  }
  return <Dashboard registered={registered} report={report} dates={dates} today={today}/>
}
