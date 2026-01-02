import OtherProfilesClient from "../../component/otherprofileclient";

export default async function OtherProfiles({ params }) {
    const { userId } = await params; // ✅ await is required in server component
    return (
        <div>
            <OtherProfilesClient userId={userId} />
        </div>
    );
}
