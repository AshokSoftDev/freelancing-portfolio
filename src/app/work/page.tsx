import {WorkList} from '@/features/work/WorkList'
import {Intro} from '@/components/ui/Elements'
export default function Work(){
 return <div className="wrap"><Intro label="Work" title="Projects in focus" description="Five projects across healthcare, communications, AI search and commerce. Explore the decisions behind each workflow."/><WorkList/></div>
}
