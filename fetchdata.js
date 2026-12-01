export async function dataplant() {
    const res=await fetch('plants.json');
    const data=await res.json();
    return data.plants;
}
