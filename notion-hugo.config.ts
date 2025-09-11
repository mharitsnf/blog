import { UserConfig } from "./src/config"

const userConfig: UserConfig = {
    base_url: "https://e4ac32e2.blog-2ty.pages.dev",
    mount: {
        manual: false,
        page_url: 'https://www.notion.so/mharitsnf/Notion-Hugo-26bbcc75df62814080abfcb06c087058?source=copy_link',
        pages: [
            // {
            //     page_id: '<page_id>',
            //     target_folder: 'path/relative/to/content/folder'
            // }
            {
                page_id: '45eb121158b9489480ec000fd25c812b',
                target_folder: '.'
            }
        ],
        databases: [
            // {
            //     database_id: '<database_id>',
            //     target_folder: 'path/relative/to/content/folder'
            // }
            {
                database_id: 'b7b1816c05ec464391c8c111fa242985',
                target_folder: '.'
            }
        ],
    }
}

export default userConfig;
