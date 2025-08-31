import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Github } from "lucide-react"

export default function Login() {
    return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="w-full max-w-sm">
                <Card className="w-full">
                    <CardHeader className="text-center">
                        {/* Replace this div with your actual logo component */}
                        <div className="mx-auto mb-4 h-12 w-12 rounded-lg flex items-center justify-center">
                            <svg width="505" height="504" viewBox="0 0 505 504" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M504.51 323.993L414.668 424.738L372.365 296.548L462.177 195.813L504.51 323.993Z" fill="#660033" />
                                <path d="M276.652 399.249L408.806 426.674L366.474 298.494L234.329 271.049L276.652 399.249Z" fill="#330033" />
                                <path d="M367.727 292.443L457.568 191.698L325.424 164.253L235.582 264.998L367.727 292.443Z" fill="#820233" />
                                <path d="M270.77 401.175L180.948 501.93L138.635 373.759L228.457 273.004L270.77 401.175Z" fill="#2E112D" />
                                <path d="M42.9316 476.44L175.076 503.885L132.753 375.685L0.599132 348.26L42.9316 476.44Z" fill="black" />
                                <path d="M134.007 369.635L223.848 268.89L91.7036 241.445L1.86217 342.19L134.007 369.635Z" fill="#333333" />
                                <path d="M320.795 160.128L230.973 260.883L188.651 132.683L278.492 31.9384L320.795 160.128Z" fill="#993333" />
                                <path d="M92.9567 235.394L225.111 262.819L182.779 134.639L50.6341 107.194L92.9567 235.394Z" fill="#663333" />
                                <path d="M184.042 128.569L273.863 27.8139L141.709 0.388414L51.8873 101.143L184.042 128.569Z" fill="#F0443A" />
                            </svg>            </div>
                        <CardTitle>Welcome back</CardTitle>
                        <CardDescription>
                            Sign in to your account using your preferred method
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <Button variant="outline" className="w-full flex items-center gap-3">
                            <Github></Github>
                            Continue with GitHub
                        </Button>

                        <Button variant="outline" className="w-full flex items-center gap-3">
                            <svg className="h-5 w-5" viewBox="0 0 24 24">
                                <path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#fbbc05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                <path fill="#ea4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                            Continue with Google
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}