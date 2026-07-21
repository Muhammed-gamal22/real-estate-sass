import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


const CustomDropdown = ({ render, content }: { render: any, content: any }) => {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>{render}</DropdownMenuTrigger>
            <DropdownMenuContent className="w-40" align="start">
                <DropdownMenuGroup>
                    {content}
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default CustomDropdown