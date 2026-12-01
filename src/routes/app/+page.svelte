<script lang="ts">
	import type { PageProps } from "./$types";

	const { data }: PageProps = $props();
</script>

<p>This is the user dashboard</p>
<p>
	Hi {data.user.name}
</p>
