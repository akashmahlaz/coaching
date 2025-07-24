import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Users, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Avatar } from "@/components/ui/avatar"


export default function FacultyPanel() { 
    const coachData = [
      {
        id: 1,
        name: "Anurag Kashyap(Ex-Marine Officer) ",
        subject: "History, Current Affairs and Ethics",
        rating: 4.9,
        students: 2345,
        hourlyRate: 65,
        experience: "11 years",
        status: "active",
        photo: "/ANURAGji.png"
      },
      {
        id: 2,
        name: "Gourav Maurya (M. Tech/ NIT) ",
        subject: "Polity and Governance",
        rating: 4.8,
        students: 1236,
        hourlyRate: 58,
        experience: "9 years",
        status: "coming soon",
        photo: "/logo.jpg"
      },
      {
        id: 3,
        name: "Abhishek Tripathi (IIT Kharagpur) ",
        subject: "CSAT Reading Comprehension",
        rating: 4.7,
        students: 1108,
        hourlyRate: 62,
        experience: "10 years",
        status: "coming soon",
        photo: "/window.svg"
      }
    ]
    return (
        <div className="min-h-screen">
           <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
               Our Faculty Panel  
              </CardTitle>
              <CardDescription>Ex-Officers/IITans/NITans </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableCaption>Updated in real-time based on student feedback</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Coach</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead className="text-center">Rating</TableHead>
                    <TableHead className="text-center">Students</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {coachData.map((coach) => (
                    <TableRow key={coach.id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          <Avatar>
                            <img src={coach.photo} alt={coach.name} className="w-8 h-8 rounded-full object-cover" />
                          </Avatar>
                          <div>
                            <div>{coach.name}</div>
                            <div className="text-xs text-muted-foreground">{coach.experience}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{coach.subject}</Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-medium">{coach.rating}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge variant="outline">{coach.students}</Badge>
                      </TableCell>
                      {/* <TableCell className="text-center">
                        <span className="font-medium">${coach.hourlyRate}</span>
                      </TableCell> */}
                      <TableCell className="text-center">
                        <Badge variant={coach.status === "active" ? "default" : "secondary"}>
                          {coach.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
    )
}