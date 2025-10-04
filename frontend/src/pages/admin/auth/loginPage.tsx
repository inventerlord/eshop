import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { CheckCircle, LoaderCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { loginFormSchema } from "./schemas";
import { useAppDispatch } from "@/store/hooks";
import { useMutation } from "@tanstack/react-query";
import { loginAdmin } from "@/services/auth_admin.service";
import { toast } from "react-toastify";
import { setCredentials } from "@/store/authAdminSlice";


type LoginFormValues = z.infer<typeof loginFormSchema>;
const LoginPage = () => {
    const navigate = useNavigate()
    const dispatch = useAppDispatch()

    const { register, handleSubmit, formState: { errors, isSubmitting }, setValue, watch } = useForm<LoginFormValues>({
        resolver: zodResolver(loginFormSchema),
        defaultValues: {
            username: "",
            password: "",
        },
        mode: "onChange"
    })



    const loginMutation = useMutation({
        mutationFn: loginAdmin,
        onSuccess: (data) => {
            dispatch(setCredentials(data))
            toast.success("Login Success", {
                toastId: "loginSuccess"
            })
            navigate("/")
        },
        onError: (error: any) => {
            toast.error(error, {
                toastId: "loginError"
            })
        },
    })
    const onSubmit = async (data: LoginFormValues) => {
        try {
            await loginMutation.mutateAsync(data);
        } catch (error) {
            // already handled in onError
        }
    }
    return (<div className={cn("flex flex-col gap-6")}>
        <Card>
            <CardHeader>
                <CardTitle className="text-2xl">Login</CardTitle>
                <CardDescription>
                    Enter your email below to login to your account
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="flex flex-col gap-6">
                        <div className="grid gap-2 relative">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="username"
                                type="text"
                                placeholder="m@example.com"
                                {...register("username")}
                            />
                            {!errors.username && watch('username') && (
                                <CheckCircle className="absolute right-3 top-2/3 transform -translate-y-1/2 h-5 w-5 text-green-500" />
                            )}
                            {errors.username && (
                                <p className="text-sm text-red-500">{errors.username.message}</p>
                            )}
                        </div>
                        <div className="grid gap-2 relative">
                            <div className="flex items-center">
                                <Label htmlFor="password">Password</Label>
                                <Link
                                    to="/forgot-password"
                                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                                >
                                    Forgot your password?
                                </Link>
                            </div>
                            <Input id="password" type="password" {...register("password")} />
                            {!errors.password && watch('password') && (
                                <CheckCircle className="absolute right-3 top-2/3 transform -translate-y-1/2 h-5 w-5 text-green-500" />
                            )}
                            {errors.password && (
                                <p className="text-sm text-red-500">{errors.password.message}</p>
                            )}
                        </div>
                        <Button type="submit" className="w-full" disabled={isSubmitting}>
                            Login {isSubmitting && <LoaderCircle size={30} className="animate-spin" />}
                        </Button>
                        <Button type="button" variant="outline" className="w-full" >
                            Login with Google
                        </Button>
                    </div>
                    <div className="mt-4 text-sm flex gap-2 justify-center">
                        Don&apos;t have an account?
                        <Link to={"/register"} className="underline underline-offset-4">
                            Sign up
                        </Link>
                    </div>
                </form>
            </CardContent>
        </Card>
    </div>);
}

export default LoginPage;