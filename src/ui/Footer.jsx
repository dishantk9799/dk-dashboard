const Footer = () => {
    return (
        <footer className="border-t border-gray-800 mt-10 p-4 flex justify-between text-xs text-gray-500">
            <div>dk dashboard ©</div>
            <div className="flex gap-4">
                <span className="cursor-pointer hover:text-white">Support</span>
                <span className="cursor-pointer hover:text-white">Help Center</span>
                <span className="cursor-pointer hover:text-white">Privacy</span>
                <span className="cursor-pointer hover:text-white">Terms</span>
            </div>
        </footer>
    )
}

export default Footer
