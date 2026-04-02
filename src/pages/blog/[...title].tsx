import { useRouter } from "next/router";

export default function BlogSite() {
	const router = useRouter();

	console.log(router.query);

	return <div>Blog site - {router.query.title}</div>
}