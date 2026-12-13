import Classroom from "./classroom";
export default async function Page({params}:{params:Promise<{id:string}>}) {
  return <Classroom id={(await params).id}/>;
}
